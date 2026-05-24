import { NotFoundError } from '../errors/http-errors.js';
import { movementsRepository } from '../repositories/movements.repository.js';
import type { Movement } from '../types/movements.types.js';

export const movementsService = {
  getAllMovements(): Promise<Movement[]> {
    return movementsRepository.findAll();
  },

  getMovementsByDanceId(danceId: number): Promise<Movement[]> {
    return movementsRepository.findByDanceId(danceId);
  },

  async getMovementByDanceIdAndMovementId(
    danceId: number,
    movementId: number,
  ): Promise<Movement> {
    const movement = await movementsRepository.findByDanceIdAndMovementId(
      danceId,
      movementId,
    );

    if (!movement) {
      throw new NotFoundError('Movement not found');
    }

    return movement;
  },
};