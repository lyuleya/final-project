import type { NextFunction, Request, Response } from 'express';
import { movementsService } from '../services/movements.service.js';
import { parseIdOrThrow } from '../utils/parse-id.js';

export const movementsController = {
  async getAllMovements(
    _request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const movements = await movementsService.getAllMovements();

      response.json(movements);
    } catch (error) {
      next(error);
    }
  },

  async getByDanceId(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const danceId = parseIdOrThrow(request.params.danceId, 'dance id');
      const movements = await movementsService.getMovementsByDanceId(danceId);

      response.json(movements);
    } catch (error) {
      next(error);
    }
  },

  async getByDanceIdAndMovementId(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const danceId = parseIdOrThrow(request.params.danceId, 'dance id');
      const movementId = parseIdOrThrow(
        request.params.movementId,
        'movement id',
      );

      const movement = await movementsService.getMovementByDanceIdAndMovementId(
        danceId,
        movementId,
      );

      response.json(movement);
    } catch (error) {
      next(error);
    }
  },
};