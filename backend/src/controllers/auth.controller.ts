import type { NextFunction, Request, Response } from 'express';
import { authService } from '../services/auth.service.js';

export const authController = {
  async register(request: Request, response: Response, next: NextFunction) {
    try {
      const result = await authService.register(request.body);

      response.status(201).json(result);
    } catch (error) {
      next(error);
    }
  },

  async login(request: Request, response: Response, next: NextFunction) {
    try {
      const result = await authService.login(request.body);

      response.json(result);
    } catch (error) {
      next(error);
    }
  },

  async me(request: Request, response: Response, next: NextFunction) {
    try {
      const user = await authService.getCurrentUser(request.userId);
      response.json(user);
    } catch (error) {
      next(error);
    }
  },
};