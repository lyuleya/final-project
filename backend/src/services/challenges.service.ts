import { challengesRepository } from '../repositories/challenges.repository.js';
import { friendshipsRepository } from '../repositories/friendships.repository.js';
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '../errors/http-errors.js';
import { getIo } from '../socket/socket.js';
import type {
  ChallengeDanceTarget,
  ChallengeType,
  CreateCustomTemplateDto,
  CreateDuelDto,
  DuelProgress,
} from '../types/challenges.types.js';

type DuelContext = {
  id: number;
  initiator_id: number;
  opponent_id: number;
  status: string;
  started_at: Date | string | null;
  ends_at: Date | string | null;
  template_type: ChallengeType;
  template_dance_id: number | null;
  template_moves_target: number | null;
  template_duration_days: number;
  template_id: number;
};

type UserDuelProgress = {
  value: number;
  goal: number;
  hasReachedGoal: boolean;
};

function validateMovesTarget(movesTarget: number | null | undefined): void {
  if (!Number.isInteger(movesTarget) || Number(movesTarget) < 1) {
    throw new BadRequestError('moves_target must be a positive integer');
  }
}

function validateDurationDays(durationDays: number): void {
  if (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 30) {
    throw new BadRequestError('duration_days must be between 1 and 30');
  }
}

function calculateTotalTarget(danceTargets: ChallengeDanceTarget[]): number {
  return danceTargets.reduce((sum, target) => sum + target.moves_target, 0);
}

async function countSimpleProgress(
  userId: number,
  danceId: number | null,
  since: Date,
): Promise<number> {
  return danceId
    ? challengesRepository.countCompletedMoviesForDanceSince(userId, danceId, since)
    : challengesRepository.countCompletedMoviesSince(userId, since);
}

async function calculateUserDuelProgress(
  userId: number,
  duel: DuelContext,
): Promise<UserDuelProgress> {
  if (!duel.started_at || duel.status === 'pending') {
    const goal = duel.template_moves_target ?? 0;
    return { value: 0, goal, hasReachedGoal: false };
  }

  const since = new Date(duel.started_at);

  if (duel.template_type === 'mixed_moves') {
    const danceTargets = await challengesRepository.findDanceTargetsByTemplateId(duel.template_id);
    const goal = calculateTotalTarget(danceTargets);

    if (goal === 0) {
      return { value: 0, goal: 0, hasReachedGoal: false };
    }

    const completedCounts = await Promise.all(
      danceTargets.map((target) =>
        challengesRepository.countCompletedMoviesForDanceSince(userId, target.dance_id, since),
      ),
    );

    const value = completedCounts.reduce((sum, count, index) => {
      const target = danceTargets[index];
      return target ? sum + Math.min(count, target.moves_target) : sum;
    }, 0);

    const hasReachedGoal = completedCounts.every((count, index) => {
      const target = danceTargets[index];
      return Boolean(target && count >= target.moves_target);
    });

    return { value, goal, hasReachedGoal };
  }

  const goal = duel.template_moves_target ?? 0;
  const value = await countSimpleProgress(userId, duel.template_dance_id ?? null, since);

  return {
    value,
    goal,
    hasReachedGoal: goal > 0 && value >= goal,
  };
}

async function emitChallengeResolved(duelId: number): Promise<void> {
  const resolvedDuel = await challengesRepository.findDuelById(duelId);

  if (!resolvedDuel) {
    return;
  }

  const io = getIo();
  io.to(`user:${resolvedDuel.initiator_id}`).emit('challenge:resolved', { duel: resolvedDuel });
  io.to(`user:${resolvedDuel.opponent_id}`).emit('challenge:resolved', { duel: resolvedDuel });
}

async function resolveByProgress(duelId: number): Promise<void> {
  const duel = await challengesRepository.findDuelById(duelId);

  if (!duel || duel.status !== 'active' || !duel.started_at) {
    return;
  }

  const [initiatorProgress, opponentProgress] = await Promise.all([
    calculateUserDuelProgress(duel.initiator_id, duel),
    calculateUserDuelProgress(duel.opponent_id, duel),
  ]);

  const anyoneReachedGoal = initiatorProgress.hasReachedGoal || opponentProgress.hasReachedGoal;

  if (!anyoneReachedGoal) {
    await challengesRepository.updateDuelStatus(duelId, 'expired');
    await emitChallengeResolved(duelId);
    return;
  }

  const winnerId =
    initiatorProgress.value >= opponentProgress.value ? duel.initiator_id : duel.opponent_id;

  await challengesRepository.updateDuelStatus(duelId, 'completed', { winner_id: winnerId });
  await emitChallengeResolved(duelId);
}

export const challengesService = {
  getTemplates() {
    return challengesRepository.findAllTemplates();
  },

  async createCustomTemplate(userId: number, dto: CreateCustomTemplateDto) {
    validateDurationDays(dto.duration_days);

    if (dto.type === 'mixed_moves') {
      const danceTargets = dto.dance_targets ?? [];

      if (danceTargets.length === 0) {
        throw new BadRequestError('dance_targets are required for mixed challenges');
      }

      for (const target of danceTargets) {
        if (!Number.isInteger(target.dance_id) || target.dance_id < 1) {
          throw new BadRequestError('dance_id must be a positive integer');
        }
        validateMovesTarget(target.moves_target);
      }

      return challengesRepository.createTemplate(userId, {
        ...dto,
        dance_id: undefined,
        moves_target: undefined,
        type: 'mixed_moves',
      });
    }

    validateMovesTarget(dto.moves_target);

    return challengesRepository.createTemplate(userId, {
      ...dto,
      type: 'moves_count',
      dance_targets: undefined,
    });
  },

  async createDuel(initiatorId: number, dto: CreateDuelDto) {
    if (initiatorId === dto.opponent_id) {
      throw new BadRequestError('You cannot challenge yourself');
    }

    const friendship = await friendshipsRepository.findAcceptedRelationBetweenUsers(
      initiatorId,
      dto.opponent_id,
    );

    if (!friendship) {
      throw new ForbiddenError('You can only challenge your friends');
    }

    const template = await challengesRepository.findTemplateById(dto.template_id);

    if (!template) {
      throw new NotFoundError('Challenge template not found');
    }

    if (template.type === 'mixed_moves' && template.dance_targets.length === 0) {
      throw new BadRequestError('Mixed challenge template has no dance targets');
    }

    const existingDuel = await challengesRepository.findActiveDuelBetweenUsersForTemplate(
      initiatorId,
      dto.opponent_id,
      dto.template_id,
    );

    if (existingDuel) {
      throw new ConflictError(
        'An active challenge with this template already exists between you two',
      );
    }

    const duel = await challengesRepository.createDuel(
      dto.template_id,
      initiatorId,
      dto.opponent_id,
    );

    return challengesRepository.findDuelById(duel.id);
  },

  async respondToDuel(duelId: number, userId: number, accept: boolean) {
    const duel = await challengesRepository.findDuelById(duelId);

    if (!duel) {
      throw new NotFoundError('Duel not found');
    }

    if (duel.opponent_id !== userId) {
      throw new ForbiddenError('Only the opponent can respond to this challenge');
    }

    if (duel.status !== 'pending') {
      throw new ConflictError('This challenge is no longer pending');
    }

    if (!accept) {
      await challengesRepository.updateDuelStatus(duelId, 'declined');
      return challengesRepository.findDuelById(duelId);
    }

    const startedAt = new Date();
    const endsAt = new Date(startedAt);
    endsAt.setDate(endsAt.getDate() + duel.template_duration_days);

    await challengesRepository.updateDuelStatus(duelId, 'active', {
      started_at: startedAt,
      ends_at: endsAt,
    });

    return challengesRepository.findDuelById(duelId);
  },

  getDuelsByUser(userId: number) {
    return challengesRepository.findDuelsByUserId(userId);
  },

  async getDuelProgress(duelId: number, userId: number): Promise<DuelProgress> {
    const duel = await challengesRepository.findDuelById(duelId);

    if (!duel) {
      throw new NotFoundError('Duel not found');
    }

    const isParticipant = duel.initiator_id === userId || duel.opponent_id === userId;

    if (!isParticipant) {
      throw new ForbiddenError('You are not a participant of this duel');
    }

    const [initiatorProgress, opponentProgress] = await Promise.all([
      calculateUserDuelProgress(duel.initiator_id, duel),
      calculateUserDuelProgress(duel.opponent_id, duel),
    ]);

    return {
      duel_id: duelId,
      initiator_progress: initiatorProgress.value,
      opponent_progress: opponentProgress.value,
      goal: initiatorProgress.goal,
    };
  },

  async checkAndResolve(duelId: number): Promise<void> {
    const duel = await challengesRepository.findDuelById(duelId);

    if (!duel || duel.status !== 'active' || !duel.started_at) {
      return;
    }

    const now = new Date();

    if (duel.ends_at && new Date(duel.ends_at) < now) {
      await resolveByProgress(duelId);
      return;
    }

    const [initiatorProgress, opponentProgress] = await Promise.all([
      calculateUserDuelProgress(duel.initiator_id, duel),
      calculateUserDuelProgress(duel.opponent_id, duel),
    ]);

    if (!initiatorProgress.hasReachedGoal && !opponentProgress.hasReachedGoal) {
      return;
    }

    const winnerId =
      initiatorProgress.value >= opponentProgress.value ? duel.initiator_id : duel.opponent_id;

    await challengesRepository.updateDuelStatus(duelId, 'completed', { winner_id: winnerId });
    await emitChallengeResolved(duelId);
  },

  resolveByProgress,

  getPendingInvitations(userId: number) {
    return challengesRepository.findPendingInvitationsByUserId(userId);
  },

  getAcceptedDuels(userId: number) {
    return challengesRepository.findAcceptedDuelsByInitiator(userId);
  },

  getFinishedDuels(userId: number) {
    return challengesRepository.findFinishedDuelsByUserId(userId);
  },

  async expireOverdueDuels(): Promise<void> {
    const expiredDuels = await challengesRepository.findExpiredActiveDuels();

    await Promise.all(expiredDuels.map((duel) => resolveByProgress(duel.id)));
  },

  cancelDuelsBetweenUsers(userIdA: number, userIdB: number): Promise<number> {
    return challengesRepository.cancelPendingDuelsBetweenUsers(userIdA, userIdB);
  },
};
