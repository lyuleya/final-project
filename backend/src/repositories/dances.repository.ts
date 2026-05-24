import { db } from '../config/db.js';
import type { Dance } from '../types/dances.types.js';

const DANCES_TABLE = 'dances';

const DANCE_COLUMNS = [
  'dances.id',
  'dances.name_uk',
  'dances.name_en',
  'dances.description_short_uk',
  'dances.description_short_en',
  'dances.description_long_uk',
  'dances.description_long_en',
  'dances.difficulty_level_uk',
  'dances.difficulty_level_en',
  'dances.created_at',
  'dances.updated_at',
] as const;

export const dancesRepository = {
  findAll(): Promise<Dance[]> {
    return db(DANCES_TABLE)
      .select(
        ...DANCE_COLUMNS,
        db.raw('COUNT(movements.id)::int AS movements_count'),
      )
      .leftJoin('movements', 'movements.dance_id', 'dances.id')
      .groupBy('dances.id')
      .orderBy('dances.id', 'asc');
  },

  findById(id: number): Promise<Dance | undefined> {
    return db(DANCES_TABLE)
      .select(...DANCE_COLUMNS)
      .where({ 'dances.id': id })
      .first();
  },
};