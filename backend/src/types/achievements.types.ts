export type Achievement = {
  id: number;
  key: string;
  name_uk: string;
  name_en: string;
  description_uk: string | null;
  description_en: string | null;
  category: 'moves' | 'dances' | 'streak' | 'social';
  threshold: number | null;
  created_at: Date;
  updated_at: Date;
};

export type UserAchievement = {
  id: number;
  user_id: number;
  achievement_id: number;
  unlocked_at: Date;
};

export type AchievementWithStatus = Achievement & {
  unlocked_at: Date | null;
};