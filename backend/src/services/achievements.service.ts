import { achievementsRepository } from '../repositories/achievements.repository.js';
import { progressRepository } from '../repositories/progress.repository.js';
import { db } from '../config/db.js';

async function tryUnlock(userId: number, key: string): Promise<boolean> {
  const achievement = await achievementsRepository.findByKey(key);
  if (!achievement) return false;

  const alreadyHas = await achievementsRepository.hasUserAchievement(userId, achievement.id);
  if (alreadyHas) return false;

  await achievementsRepository.unlockForUser(userId, achievement.id);
  return true;
}

async function unlockIfMet(
  userId: number,
  key: string,
  condition: boolean,
  unlocked: string[],
): Promise<void> {
  if (!condition) return;
  const wasUnlocked = await tryUnlock(userId, key);
  if (wasUnlocked) unlocked.push(key);
}

const MOVES_THRESHOLDS = [
  { key: 'first_move', threshold: 1 },
  { key: 'moves_5', threshold: 5 },
  { key: 'moves_10', threshold: 10 },
  { key: 'moves_20', threshold: 20 },
  { key: 'moves_50', threshold: 50 },
];

const STREAK_THRESHOLDS = [
  { key: 'streak_3', threshold: 3 },
  { key: 'streak_7', threshold: 7 },
  { key: 'streak_30', threshold: 30 },
];

const LATIN_DANCE_IDS = [6, 7, 8, 9, 10];
const STANDARD_DANCE_IDS = [1, 2, 3, 4, 5];

export const achievementsService = {
  getAllWithStatusForUser(userId: number) {
    return achievementsRepository.findAllWithStatusForUser(userId);
  },

  async checkMovesAchievements(userId: number): Promise<string[]> {
    const count = await progressRepository.countCompleted(userId);
    const unlocked: string[] = [];

    for (const { key, threshold } of MOVES_THRESHOLDS) {
      await unlockIfMet(userId, key, count >= threshold, unlocked);
    }

    return unlocked;
  },

  async checkDanceAchievements(userId: number): Promise<string[]> {
    const unlocked: string[] = [];

    const completedDances: { id: number }[] = await db('user_movement_progress as ump')
      .join('movements as m', 'ump.movement_id', 'm.id')
      .join('dances as d', 'm.dance_id', 'd.id')
      .select('d.id')
      .where({ 'ump.user_id': userId, 'ump.is_completed': true })
      .groupBy('d.id')
      .havingRaw(
        'COUNT(ump.id) = (SELECT COUNT(*) FROM movements WHERE dance_id = d.id)',
      );

    const completedCount = completedDances.length;
    const completedIds = completedDances.map((d) => d.id);

    await unlockIfMet(userId, 'first_dance', completedCount >= 1, unlocked);
    await unlockIfMet(userId, 'dances_3', completedCount >= 3, unlocked);
    await unlockIfMet(userId, 'dances_5', completedCount >= 5, unlocked);
    await unlockIfMet(userId, 'dances_10', completedCount >= 10, unlocked);

    const completedLatinCount = completedIds.filter((id) => LATIN_DANCE_IDS.includes(id)).length;
    await unlockIfMet(
      userId,
      'latin_master',
      completedLatinCount >= LATIN_DANCE_IDS.length,
      unlocked,
    );

    const completedStandardCount = completedIds.filter((id) =>
      STANDARD_DANCE_IDS.includes(id),
    ).length;
    await unlockIfMet(
      userId,
      'standard_master',
      completedStandardCount >= STANDARD_DANCE_IDS.length,
      unlocked,
    );

    return unlocked;
  },

  async checkStreakAchievements(userId: number): Promise<string[]> {
    const rows: { date: string }[] = await db('user_movement_progress')
      .select(db.raw(`DATE(updated_at AT TIME ZONE 'Europe/Kyiv') as date`))
      .where({ user_id: userId, is_completed: true })
      .groupByRaw(`DATE(updated_at AT TIME ZONE 'Europe/Kyiv')`)
      .orderBy('date', 'desc');

    let streak = 0;
    let current = new Date();
    current.setHours(0, 0, 0, 0);

    for (const row of rows) {
      const rowDate = new Date(row.date);
      rowDate.setHours(0, 0, 0, 0);
      const diffDays = Math.round(
        (current.getTime() - rowDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (diffDays <= 1) {
        streak++;
        current = rowDate;
      } else {
        break;
      }
    }

    const unlocked: string[] = [];

    for (const { key, threshold } of STREAK_THRESHOLDS) {
      await unlockIfMet(userId, key, streak >= threshold, unlocked);
    }

    return unlocked;
  },

  async checkSocialAchievements(userId: number): Promise<string[]> {
    const unlocked: string[] = [];

    const friendsCount = await db('friendships')
      .where(function () {
        this.where({ requester_user_id: userId, status: 'accepted' }).orWhere({
          addressee_user_id: userId,
          status: 'accepted',
        });
      })
      .count('id as count')
      .first();

    const count = Number(friendsCount?.count ?? 0);
    await unlockIfMet(userId, 'first_friend', count >= 1, unlocked);

    return unlocked;
  },

  async checkMessageAchievement(userId: number): Promise<string[]> {
    const unlocked: string[] = [];
    const wasUnlocked = await tryUnlock(userId, 'first_message');
    if (wasUnlocked) unlocked.push('first_message');
    return unlocked;
  },
};
