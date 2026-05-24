import type { NextFunction, Request, Response } from 'express';
import { passwordResetService } from '../services/password-reset.service.js';

export const passwordResetController = {
  async requestPasswordReset(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const email =
        typeof request.body.email === 'string' ? request.body.email : '';

      const result = await passwordResetService.requestPasswordReset(email);

      response.json(result);
    } catch (error) {
      next(error);
    }
  },

  async resetPassword(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const token =
        typeof request.body.token === 'string' ? request.body.token : '';

      const newPassword =
        typeof request.body.new_password === 'string'
          ? request.body.new_password
          : '';

      const result = await passwordResetService.resetPassword(
        token,
        newPassword,
      );

      response.json(result);
    } catch (error) {
      next(error);
    }
  },
};