import { NotFoundError } from '../errors/http-errors.js';
import { dancesRepository } from '../repositories/dances.repository.js';
import type { Dance } from '../types/dances.types.js';

export const dancesService = {
  getAllDances(): Promise<Dance[]> {
    return dancesRepository.findAll();
  },

  async getDanceById(id: number): Promise<Dance> {
    const dance = await dancesRepository.findById(id);

    if (!dance) {
      throw new NotFoundError('Dance not found');
    }

    return dance;
  },
};