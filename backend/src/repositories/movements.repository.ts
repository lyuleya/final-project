import { db } from '../config/db.js';
import type { Movement } from '../types/movements.types.js';

const MOVEMENTS_TABLE = 'movements';

const MOVEMENT_COLUMNS = [
  'id',
  'dance_id',
  'movement_name_uk',
  'movement_name_en',
  'difficulty_level_uk',
  'difficulty_level_en',
  'steps_leader_uk',
  'steps_leader_en',
  'steps_follower_uk',
  'steps_follower_en',
  'tip_uk',
  'tip_en',
  'rhythm',
  'direction_uk',
  'direction_en',
  'created_at',
  'updated_at',
] as const;

export const movementsRepository = {
  findAll(): Promise<Movement[]> {
    return db(MOVEMENTS_TABLE)
      .select(...MOVEMENT_COLUMNS)
      .orderBy('id', 'asc');
  },

  findByDanceId(danceId: number): Promise<Movement[]> {
    return db(MOVEMENTS_TABLE)
      .select(...MOVEMENT_COLUMNS)
      .where({ dance_id: danceId })
      .orderBy('id', 'asc');
  },

  findByDanceIdAndMovementId(
    danceId: number,
    movementId: number,
  ): Promise<Movement | undefined> {
    return db(MOVEMENTS_TABLE)
      .select(...MOVEMENT_COLUMNS)
      .where({
        id: movementId,
        dance_id: danceId,
      })
      .first();
  },

  findById(id: number) {
    return db(MOVEMENTS_TABLE)
      .select(...MOVEMENT_COLUMNS)
      .where({ id })
      .first();
  },
};