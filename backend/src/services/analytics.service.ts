import { analyticsRepository } from '../repositories/analytics.repository.js';

export const analyticsService = {
  async getUserAnalytics(userId: number) {
    const [activity, dances, difficulty, streak] = await Promise.all([
      analyticsRepository.getUserActivity(userId),
      analyticsRepository.getDanceProgress(userId),
      analyticsRepository.getDifficultyDistribution(userId),
      analyticsRepository.getStreak(userId),
    ]);

    return {
      activity,
      dance_progress: dances,
      difficulty_distribution: difficulty,
      streak_days: streak,
    };
  },
};