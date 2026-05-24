export type AchievementCategory = 'moves' | 'dances' | 'streak' | 'social';

export type AchievementDto = {
  id: number;
  key: string;
  name_uk: string;
  name_en: string;
  description_uk: string | null;
  description_en: string | null;
  category: AchievementCategory;
  threshold: number | null;
  unlocked_at: string | null;
};