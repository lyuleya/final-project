import { db } from '../config/db.js';
import type { Achievement, AchievementWithStatus } from '../types/achievements.types.js';

const ACHIEVEMENTS_TABLE = 'achievements';
const USER_ACHIEVEMENTS_TABLE = 'user_achievements';

export const achievementsRepository = {
  findAll(): Promise<Achievement[]> {
    return db(ACHIEVEMENTS_TABLE).select('*').orderBy('id', 'asc');
  },

  findByKey(key: string): Promise<Achievement | undefined> {
    return db(ACHIEVEMENTS_TABLE).where({ key }).first();
  },

  findAllWithStatusForUser(userId: number): Promise<AchievementWithStatus[]> {
    return db(ACHIEVEMENTS_TABLE)
      .select(
        `${ACHIEVEMENTS_TABLE}.*`,
        db.raw('ua.unlocked_at'),
      )
      .leftJoin(USER_ACHIEVEMENTS_TABLE + ' as ua', function () {
        this.on('ua.achievement_id', '=', `${ACHIEVEMENTS_TABLE}.id`).andOn(
          'ua.user_id',
          '=',
          db.raw('?', [userId]),
        );
      })
      .orderBy(`${ACHIEVEMENTS_TABLE}.id`, 'asc');
  },

  hasUserAchievement(userId: number, achievementId: number): Promise<boolean> {
    return db(USER_ACHIEVEMENTS_TABLE)
      .where({ user_id: userId, achievement_id: achievementId })
      .first()
      .then(Boolean);
  },

  unlockForUser(userId: number, achievementId: number): Promise<void> {
    return db(USER_ACHIEVEMENTS_TABLE)
      .insert({ user_id: userId, achievement_id: achievementId })
      .onConflict(['user_id', 'achievement_id'])
      .ignore()
      .then(() => undefined);
  },

  findByKeys(keys: string[]): Promise<Achievement[]> {
    return db(ACHIEVEMENTS_TABLE).whereIn('key', keys).select('*');
  },
};