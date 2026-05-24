import { NotFoundError } from '../errors/http-errors.js';
import { movementsRepository } from '../repositories/movements.repository.js';
import { progressRepository } from '../repositories/progress.repository.js';
import { achievementsService } from './achievements.service.js';
import { achievementsRepository } from '../repositories/achievements.repository.js';
import { challengesService } from './challenges.service.js';
import { challengesRepository } from '../repositories/challenges.repository.js';

export const progressService = {
  async markMovementCompleted(userId: number, movementId: number) {
    const movement = await movementsRepository.findById(movementId);

    if (!movement) {
      throw new NotFoundError('Movement not found');
    }

    const existingProgress = await progressRepository.findByUserIdAndMovementId(
      userId,
      movementId,
    );

    const result = existingProgress
      ? await progressRepository.markCompleted(existingProgress.id)
      : await progressRepository.createCompleted(userId, movementId);

    const [newMoves, newDances, newStreak] = await Promise.all([
      achievementsService.checkMovesAchievements(userId),
      achievementsService.checkDanceAchievements(userId),
      achievementsService.checkStreakAchievements(userId),
    ]);

    const newAchievementKeys = [...newMoves, ...newDances, ...newStreak];

    const newAchievements =
      newAchievementKeys.length > 0
        ? await achievementsRepository.findByKeys(newAchievementKeys)
        : [];

    const resolvedDuel = await progressService.resolveActiveDuel(userId);

    return { progress: result, newAchievements, resolvedDuel };
  },

  async resolveActiveDuel(userId: number) {
    const allDuels = await challengesRepository.findDuelsByUserId(userId);
    const activeDuels = allDuels.filter((d) => d.status === 'active');

    for (const duel of activeDuels) {
      await challengesService.checkAndResolve(duel.id);
      const updated = await challengesRepository.findDuelById(duel.id);

      if (updated?.status === 'completed') {
        return updated;
      }
    }

    return null;
  },

  async markMovementIncomplete(userId: number, movementId: number) {
    const movement = await movementsRepository.findById(movementId);

    if (!movement) {
      throw new NotFoundError('Movement not found');
    }

    const existingProgress = await progressRepository.findByUserIdAndMovementId(
      userId,
      movementId,
    );

    if (!existingProgress) {
      return progressRepository.createIncomplete(userId, movementId);
    }

    return progressRepository.markIncomplete(existingProgress.id);
  },

  getCompletedProgressByDanceId(userId: number, danceId: number) {
    return progressRepository.findCompletedByUserIdAndDanceId(userId, danceId);
  },

  getCompletedCountPerDance(userId: number) {
    return progressRepository.getCompletedCountPerDance(userId);
  },
};