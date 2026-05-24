import type { Request, Response, NextFunction } from 'express';
import { analyticsService } from '../services/analytics.service.js';

export const analyticsController = {
  async getMyAnalytics(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const data = await analyticsService.getUserAnalytics(request.userId);
      response.json(data);
    } catch (error) {
      next(error);
    }
  },
};