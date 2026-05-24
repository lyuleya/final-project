export type UserActivityItem = {
  date: string;
  moves_count: number | string;
};

export type UserDanceProgressItem = {
  id: number;
  name_uk: string;
  name_en: string;
  completed: number | string;
  total: number | string;
};

export type UserDifficultyDistributionItem = {
  difficulty_level_uk: string;
  difficulty_level_en: string;
  value: number | string;
};

export type UserAnalytics = {
  activity: UserActivityItem[];
  dance_progress: UserDanceProgressItem[];
  difficulty_distribution: UserDifficultyDistributionItem[];
  streak_days: number;
};