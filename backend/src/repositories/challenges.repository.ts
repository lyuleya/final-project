import { db } from '../config/db.js';
import type {
  ChallengeDanceTarget,
  ChallengeTemplate,
  ChallengeDuel,
  CreateCustomTemplateDto,
  DuelStatus,
} from '../types/challenges.types.js';

const TEMPLATES_TABLE = 'challenge_templates';
const TARGETS_TABLE = 'challenge_template_dance_targets';
const DUELS_TABLE = 'challenge_duels';

const DUEL_WITH_DETAILS_SELECT = [
  `${DUELS_TABLE}.*`,
  `${TEMPLATES_TABLE}.type as template_type`,
  `${TEMPLATES_TABLE}.title_uk as template_title_uk`,
  `${TEMPLATES_TABLE}.title_en as template_title_en`,
  `${TEMPLATES_TABLE}.dance_id as template_dance_id`,
  `${TEMPLATES_TABLE}.moves_target as template_moves_target`,
  `${TEMPLATES_TABLE}.duration_days as template_duration_days`,
  'initiator.id as initiator_id',
  'initiator.nickname as initiator_username',
  'opponent.id as opponent_id',
  'opponent.nickname as opponent_username',
  'winner.id as winner_id',
  'winner.nickname as winner_username',
] as const;

type TemplateWithTargets = ChallengeTemplate & {
  dance_targets: ChallengeDanceTarget[];
};

async function attachDanceTargets(
  template: ChallengeTemplate | undefined,
): Promise<TemplateWithTargets | undefined> {
  if (!template) {
    return undefined;
  }

  const danceTargets = await challengesRepository.findDanceTargetsByTemplateId(template.id);

  return {
    ...template,
    dance_targets: danceTargets,
  };
}

async function attachDanceTargetsToTemplates(
  templates: ChallengeTemplate[],
): Promise<TemplateWithTargets[]> {
  if (templates.length === 0) {
    return [];
  }

  const templateIds = templates.map((template) => template.id);
  const danceTargets = await db(TARGETS_TABLE)
    .whereIn('template_id', templateIds)
    .orderBy('id', 'asc');

  const targetsByTemplateId = new Map<number, ChallengeDanceTarget[]>();

  for (const target of danceTargets as ChallengeDanceTarget[]) {
    const previousTargets = targetsByTemplateId.get(target.template_id) ?? [];
    targetsByTemplateId.set(target.template_id, [...previousTargets, target]);
  }

  return templates.map((template) => ({
    ...template,
    dance_targets: targetsByTemplateId.get(template.id) ?? [],
  }));
}

export const challengesRepository = {
  async findAllTemplates(): Promise<TemplateWithTargets[]> {
    const templates = await db(TEMPLATES_TABLE).orderBy('created_at', 'asc');

    return attachDanceTargetsToTemplates(templates as ChallengeTemplate[]);
  },

  async findTemplateById(id: number): Promise<TemplateWithTargets | undefined> {
    const template = await db(TEMPLATES_TABLE).where({ id }).first();

    return attachDanceTargets(template as ChallengeTemplate | undefined);
  },

  findDanceTargetsByTemplateId(templateId: number): Promise<ChallengeDanceTarget[]> {
    return db(TARGETS_TABLE)
      .where({ template_id: templateId })
      .orderBy('id', 'asc');
  },

  async createTemplate(
    creatorId: number,
    dto: CreateCustomTemplateDto,
  ): Promise<TemplateWithTargets> {
    const template = await db.transaction(async (trx) => {
      const [createdTemplate] = await trx(TEMPLATES_TABLE)
        .insert({
          creator_id: creatorId,
          type: dto.type,
          title_uk: dto.title_uk,
          title_en: dto.title_en,
          dance_id: dto.dance_id ?? null,
          moves_target: dto.moves_target ?? null,
          duration_days: dto.duration_days,
        })
        .returning('*');

      const danceTargets = dto.dance_targets ?? [];

      if (danceTargets.length > 0) {
        await trx(TARGETS_TABLE).insert(
          danceTargets.map((target) => ({
            template_id: createdTemplate.id,
            dance_id: target.dance_id,
            moves_target: target.moves_target,
          })),
        );
      }

      return createdTemplate as ChallengeTemplate;
    });

    const templateWithTargets = await attachDanceTargets(template);

    if (!templateWithTargets) {
      throw new Error('Created challenge template was not found');
    }

    return templateWithTargets;
  },

  findDuelById(id: number) {
    return db(DUELS_TABLE)
      .join(TEMPLATES_TABLE, `${DUELS_TABLE}.template_id`, `${TEMPLATES_TABLE}.id`)
      .join('users as initiator', `${DUELS_TABLE}.initiator_id`, 'initiator.id')
      .join('users as opponent', `${DUELS_TABLE}.opponent_id`, 'opponent.id')
      .leftJoin('users as winner', `${DUELS_TABLE}.winner_id`, 'winner.id')
      .select(DUEL_WITH_DETAILS_SELECT)
      .where(`${DUELS_TABLE}.id`, id)
      .first();
  },

  findActiveDuelBetweenUsersForTemplate(
    userIdA: number,
    userIdB: number,
    templateId: number,
  ): Promise<ChallengeDuel | undefined> {
    return db(DUELS_TABLE)
      .where({ template_id: templateId })
      .where((builder) => {
        builder
          .where({ initiator_id: userIdA, opponent_id: userIdB })
          .orWhere({ initiator_id: userIdB, opponent_id: userIdA });
      })
      .whereIn('status', ['pending', 'active'])
      .first();
  },

  findDuelsByUserId(userId: number) {
    return db(DUELS_TABLE)
      .leftJoin(TEMPLATES_TABLE, `${DUELS_TABLE}.template_id`, `${TEMPLATES_TABLE}.id`)
      .join('users as initiator', `${DUELS_TABLE}.initiator_id`, 'initiator.id')
      .join('users as opponent', `${DUELS_TABLE}.opponent_id`, 'opponent.id')
      .leftJoin('users as winner', `${DUELS_TABLE}.winner_id`, 'winner.id')
      .select(DUEL_WITH_DETAILS_SELECT)
      .where(function () {
        this.where(`${DUELS_TABLE}.initiator_id`, userId).orWhere(
          `${DUELS_TABLE}.opponent_id`,
          userId,
        );
      })
      .orderBy(`${DUELS_TABLE}.created_at`, 'desc');
  },

  async createDuel(
    templateId: number,
    initiatorId: number,
    opponentId: number,
  ): Promise<ChallengeDuel> {
    const [duel] = await db(DUELS_TABLE)
      .insert({
        template_id: templateId,
        initiator_id: initiatorId,
        opponent_id: opponentId,
        status: 'pending',
      })
      .returning('*');

    return duel;
  },

  async updateDuelStatus(
    duelId: number,
    status: DuelStatus,
    extra: Partial<Pick<ChallengeDuel, 'started_at' | 'ends_at' | 'winner_id'>> = {},
  ): Promise<ChallengeDuel> {
    const [updated] = await db(DUELS_TABLE)
      .where({ id: duelId })
      .update({ status, ...extra, updated_at: db.fn.now() })
      .returning('*');

    return updated;
  },

  cancelPendingDuelsBetweenUsers(
    userIdA: number,
    userIdB: number,
  ): Promise<number> {
    return db(DUELS_TABLE)
      .where({ status: 'pending' })
      .where((builder) => {
        builder
          .where({ initiator_id: userIdA, opponent_id: userIdB })
          .orWhere({ initiator_id: userIdB, opponent_id: userIdA });
      })
      .update({ status: 'cancelled', updated_at: db.fn.now() });
  },

  cancelActiveDuelsBetweenUsers(userIdA: number, userIdB: number): Promise<number> {
    return db(DUELS_TABLE)
      .where({ status: 'active' })
      .where((builder) => {
        builder
          .where({ initiator_id: userIdA, opponent_id: userIdB })
          .orWhere({ initiator_id: userIdB, opponent_id: userIdA });
      })
      .update({ status: 'cancelled', updated_at: db.fn.now() });
  },

  countCompletedMoviesSince(userId: number, since: Date): Promise<number> {
    return db('user_movement_progress')
      .where({ user_id: userId, is_completed: true })
      .where('completed_at', '>=', since)
      .count('id as count')
      .first()
      .then((row) => Number(row?.count ?? 0));
  },

  countCompletedMoviesForDanceSince(
    userId: number,
    danceId: number,
    since: Date,
  ): Promise<number> {
    return db('user_movement_progress')
      .join('movements', 'user_movement_progress.movement_id', 'movements.id')
      .where({
        'user_movement_progress.user_id': userId,
        'user_movement_progress.is_completed': true,
        'movements.dance_id': danceId,
      })
      .where('user_movement_progress.completed_at', '>=', since)
      .count('user_movement_progress.id as count')
      .first()
      .then((row) => Number(row?.count ?? 0));
  },

  findPendingInvitationsByUserId(userId: number) {
    return db(DUELS_TABLE)
      .join(TEMPLATES_TABLE, `${DUELS_TABLE}.template_id`, `${TEMPLATES_TABLE}.id`)
      .join('users as initiator', `${DUELS_TABLE}.initiator_id`, 'initiator.id')
      .join('users as opponent', `${DUELS_TABLE}.opponent_id`, 'opponent.id')
      .leftJoin('users as winner', `${DUELS_TABLE}.winner_id`, 'winner.id')
      .select(DUEL_WITH_DETAILS_SELECT)
      .where(`${DUELS_TABLE}.opponent_id`, userId)
      .where(`${DUELS_TABLE}.status`, 'pending')
      .orderBy(`${DUELS_TABLE}.created_at`, 'desc');
  },

  findCompletedDuelsByUserId(userId: number) {
    return db(DUELS_TABLE)
      .join(TEMPLATES_TABLE, `${DUELS_TABLE}.template_id`, `${TEMPLATES_TABLE}.id`)
      .join('users as initiator', `${DUELS_TABLE}.initiator_id`, 'initiator.id')
      .join('users as opponent', `${DUELS_TABLE}.opponent_id`, 'opponent.id')
      .leftJoin('users as winner', `${DUELS_TABLE}.winner_id`, 'winner.id')
      .select(DUEL_WITH_DETAILS_SELECT)
      .where(function () {
        this.where(`${DUELS_TABLE}.initiator_id`, userId).orWhere(
          `${DUELS_TABLE}.opponent_id`,
          userId,
        );
      })
      .where(`${DUELS_TABLE}.status`, 'completed')
      .orderBy(`${DUELS_TABLE}.created_at`, 'desc');
  },

  findActiveDuelsByUserId(userId: number): Promise<ChallengeDuel[]> {
    return db(DUELS_TABLE)
      .where({ status: 'active' })
      .where(function () {
        this.where({ initiator_id: userId }).orWhere({ opponent_id: userId });
      });
  },

  findFinishedDuelsByUserId(userId: number) {
    return db(DUELS_TABLE)
      .leftJoin(TEMPLATES_TABLE, `${DUELS_TABLE}.template_id`, `${TEMPLATES_TABLE}.id`)
      .join('users as initiator', `${DUELS_TABLE}.initiator_id`, 'initiator.id')
      .join('users as opponent', `${DUELS_TABLE}.opponent_id`, 'opponent.id')
      .leftJoin('users as winner', `${DUELS_TABLE}.winner_id`, 'winner.id')
      .select(DUEL_WITH_DETAILS_SELECT)
      .where(function () {
        this.where(`${DUELS_TABLE}.status`, 'completed')
          .orWhere(`${DUELS_TABLE}.status`, 'expired')
          .orWhere(function () {
            this.where(`${DUELS_TABLE}.status`, 'declined').andWhere(
              `${DUELS_TABLE}.initiator_id`,
              userId,
            );
          });
      })
      .where(function () {
        this.where(`${DUELS_TABLE}.initiator_id`, userId).orWhere(
          `${DUELS_TABLE}.opponent_id`,
          userId,
        );
      })
      .orderBy(`${DUELS_TABLE}.created_at`, 'desc');
  },

  findAcceptedDuelsByInitiator(userId: number) {
    return db(DUELS_TABLE)
      .leftJoin(TEMPLATES_TABLE, `${DUELS_TABLE}.template_id`, `${TEMPLATES_TABLE}.id`)
      .join('users as initiator', `${DUELS_TABLE}.initiator_id`, 'initiator.id')
      .join('users as opponent', `${DUELS_TABLE}.opponent_id`, 'opponent.id')
      .leftJoin('users as winner', `${DUELS_TABLE}.winner_id`, 'winner.id')
      .select(DUEL_WITH_DETAILS_SELECT)
      .where(`${DUELS_TABLE}.initiator_id`, userId)
      .where(`${DUELS_TABLE}.status`, 'active')
      .orderBy(`${DUELS_TABLE}.started_at`, 'desc');
  },

  findExpiredActiveDuels(): Promise<ChallengeDuel[]> {
    return db(DUELS_TABLE)
      .where({ status: 'active' })
      .where('ends_at', '<', db.fn.now());
  },
};
