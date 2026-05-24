import type { NextFunction, Request, Response } from 'express';
import { dancesService } from '../services/dances.service.js';
import { parseIdOrThrow } from '../utils/parse-id.js';

export const dancesController = {
  async getAllDances(
    _request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const dances = await dancesService.getAllDances();

      response.json(dances);
    } catch (error) {
      next(error);
    }
  },

  async getDanceById(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const danceId = parseIdOrThrow(request.params.danceId, 'dance id');
      const dance = await dancesService.getDanceById(danceId);

      response.json(dance);
    } catch (error) {
      next(error);
    }
  },
};