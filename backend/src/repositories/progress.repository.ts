import { db } from '../config/db.js';
import type { UserMovementProgress } from '../types/progress.types.js';

const PROGRESS_TABLE = 'user_movement_progress';

export const progressRepository = {
  findByUserIdAndMovementId(
    userId: number,
    movementId: number,
  ): Promise<UserMovementProgress | undefined> {
    return db(PROGRESS_TABLE)
      .where({
        user_id: userId,
        movement_id: movementId,
      })
      .first();
  },

  async createCompleted(
    userId: number,
    movementId: number,
  ): Promise<UserMovementProgress> {
    const [createdRecord] = await db(PROGRESS_TABLE)
      .insert({
        user_id: userId,
        movement_id: movementId,
        is_completed: true,
        completed_at: db.fn.now(),
      })
      .returning('*');

    return createdRecord;
  },

  async createIncomplete(
    userId: number,
    movementId: number,
  ): Promise<UserMovementProgress> {
    const [createdRecord] = await db(PROGRESS_TABLE)
      .insert({
        user_id: userId,
        movement_id: movementId,
        is_completed: false,
      })
      .returning('*');

    return createdRecord;
  },

  async markCompleted(progressId: number): Promise<UserMovementProgress> {
    const [updatedRecord] = await db(PROGRESS_TABLE)
      .where({ id: progressId })
      .update({
        is_completed: true,
        completed_at: db.fn.now(),
        updated_at: db.fn.now(),
      })
      .returning('*');

    return updatedRecord;
  },

  async markIncomplete(progressId: number): Promise<UserMovementProgress> {
    const [updatedRecord] = await db(PROGRESS_TABLE)
      .where({ id: progressId })
      .update({
        is_completed: false,
        completed_at: null,
        updated_at: db.fn.now(),
      })
      .returning('*');

    return updatedRecord;
  },

  findCompletedByUserIdAndDanceId(userId: number, danceId: number) {
    return db(PROGRESS_TABLE)
      .join('movements', 'user_movement_progress.movement_id', 'movements.id')
      .select(
        'user_movement_progress.id',
        'user_movement_progress.user_id',
        'user_movement_progress.movement_id',
        'user_movement_progress.is_completed',
        'user_movement_progress.completed_at',
        'user_movement_progress.created_at',
        'user_movement_progress.updated_at',
      )
      .where({
        'user_movement_progress.user_id': userId,
        'movements.dance_id': danceId,
        'user_movement_progress.is_completed': true,
      });
  },

  getCompletedCountPerDance(userId: number): Promise<{ dance_id: number; completed: number }[]> {
    return db('user_movement_progress as ump')
      .join('movements as m', 'ump.movement_id', 'm.id')
      .select('m.dance_id', db.raw('COUNT(ump.id)::int as completed'))
      .where({ 'ump.user_id': userId, 'ump.is_completed': true })
      .groupBy('m.dance_id');
  },

  async countCompleted(userId: number): Promise<number> {
    const result = await db(PROGRESS_TABLE)
      .where({ user_id: userId, is_completed: true })
      .count('id as count')
      .first();

    return Number(result?.count ?? 0);
  },
};