import { db } from '../config/db.js';

export const analyticsRepository = {
  async getUserActivity(userId: number) {
    return db('user_movement_progress as ump')
      .select(
        db.raw(`DATE(ump.updated_at AT TIME ZONE 'Europe/Kyiv') as date`),
        db.raw(`COUNT(ump.id)::int as moves_count`),
      )
      .where({ 'ump.user_id': userId, 'ump.is_completed': true })
      .groupByRaw(`DATE(ump.updated_at AT TIME ZONE 'Europe/Kyiv')`)
      .orderBy('date', 'asc');
  },

  async getDanceProgress(userId: number) {
    return db('movements as m')
      .join('dances as d', 'm.dance_id', 'd.id')
      .leftJoin('user_movement_progress as ump', function () {
        this.on('ump.movement_id', '=', 'm.id')
          .andOn('ump.user_id', '=', db.raw('?', [userId]));
      })
      .select(
        'd.id',
        'd.name_uk',
        'd.name_en',
        db.raw('COUNT(m.id) as total'),
        db.raw(`
        COUNT(CASE WHEN ump.is_completed = true THEN 1 END) as completed
      `),
      )
      .groupBy('d.id', 'd.name_uk', 'd.name_en')
      .orderBy('d.id', 'asc');
  },

  async getDifficultyDistribution(userId: number) {
    return db('user_movement_progress as ump')
      .join('movements as m', 'ump.movement_id', 'm.id')
      .select(
        'm.difficulty_level_uk',
        'm.difficulty_level_en',
        db.raw('COUNT(*) as value'),
      )
      .where({
        'ump.user_id': userId,
        'ump.is_completed': true,
      })
      .groupBy('m.difficulty_level_uk', 'm.difficulty_level_en');
  },

  async getStreak(userId: number) {
    const rows = await db('user_movement_progress')
      .select(db.raw(`DATE(updated_at AT TIME ZONE 'Europe/Kyiv') as date`))
      .where({ user_id: userId, is_completed: true })
      .groupByRaw(`DATE(updated_at AT TIME ZONE 'Europe/Kyiv')`)
      .orderBy('date', 'desc');

    let streak = 0;
    let currentDate = new Date();

    for (const row of rows) {
      const rowDate = new Date(row.date);

      const current = new Date(currentDate);
      const target = new Date(rowDate);

      current.setHours(0, 0, 0, 0);
      target.setHours(0, 0, 0, 0);

      const diff = (current.getTime() - target.getTime()) / (1000 * 60 * 60 * 24);

      if (diff === streak) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  },
};