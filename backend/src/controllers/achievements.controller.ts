import type { NextFunction, Request, Response } from 'express';
import { achievementsService } from '../services/achievements.service.js';

export const achievementsController = {
  async getMyAchievements(request: Request, response: Response, next: NextFunction) {
    try {
      const achievements = await achievementsService.getAllWithStatusForUser(
        request.userId,
      );
      response.json(achievements);
    } catch (error) {
      next(error);
    }
  },
};