import type { NextFunction, Request, Response } from 'express';
import { progressService } from '../services/progress.service.js';
import { challengesService } from '../services/challenges.service.js';
import { challengesRepository } from '../repositories/challenges.repository.js';
import { parseIdOrThrow } from '../utils/parse-id.js';
import { getIo } from '../socket/socket.js';

async function emitActiveDuelsProgress(userId: number): Promise<void> {
  const io = getIo();
  const activeDuels = await challengesRepository.findActiveDuelsByUserId(userId);

  await Promise.all(
    activeDuels.map(async (duel) => {
      try {
        const progress = await challengesService.getDuelProgress(duel.id, userId);
        io.to(`user:${duel.initiator_id}`).emit('challenge:progress_updated', { progress });
        io.to(`user:${duel.opponent_id}`).emit('challenge:progress_updated', { progress });
      } catch {
        // 
      }
    }),
  );
}

export const progressController = {
  async markCompleted(request: Request, response: Response, next: NextFunction) {
    try {
      const movementId = parseIdOrThrow(request.params.movementId, 'movement id');
      const result = await progressService.markMovementCompleted(request.userId, movementId);

      await emitActiveDuelsProgress(request.userId);

      response.json(result);
    } catch (error) {
      next(error);
    }
  },

  async markIncomplete(request: Request, response: Response, next: NextFunction) {
    try {
      const movementId = parseIdOrThrow(request.params.movementId, 'movement id');
      const result = await progressService.markMovementIncomplete(request.userId, movementId);

      await emitActiveDuelsProgress(request.userId);

      response.json(result);
    } catch (error) {
      next(error);
    }
  },

  async getDanceProgress(request: Request, response: Response, next: NextFunction) {
    try {
      const danceId = parseIdOrThrow(request.params.danceId, 'dance id');
      const result = await progressService.getCompletedProgressByDanceId(request.userId, danceId);

      response.json(result);
    } catch (error) {
      next(error);
    }
  },

  async getProgressSummary(request: Request, response: Response, next: NextFunction) {
    try {
      const result = await progressService.getCompletedCountPerDance(request.userId);
      response.json(result);
    } catch (error) {
      next(error);
    }
  },
};
