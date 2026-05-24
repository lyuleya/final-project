import type { NextFunction, Request, Response } from 'express';
import { usersService } from '../services/users.service.js';

export const usersController = {
  async updateMe(request: Request, response: Response, next: NextFunction) {
    try {
      const updatedUser = await usersService.updateCurrentUser(request.userId, {
        name: typeof request.body.name === 'string' ? request.body.name : '',
        nickname: typeof request.body.nickname === 'string' ? request.body.nickname : '',
        preferred_language:
          typeof request.body.preferred_language === 'string'
            ? request.body.preferred_language
            : 'uk',
        email: typeof request.body.email === 'string' ? request.body.email : undefined,
        current_password:
          typeof request.body.current_password === 'string'
            ? request.body.current_password
            : undefined,
        new_password:
          typeof request.body.new_password === 'string' ? request.body.new_password : undefined,
      });

      response.json(updatedUser);
    } catch (error) {
      next(error);
    }
  },

  async getMyStats(request: Request, response: Response, next: NextFunction) {
    try {
      const stats = await usersService.getCurrentUserStats(request.userId);
      response.json(stats);
    } catch (error) {
      next(error);
    }
  },
};
