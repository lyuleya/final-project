export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type Dance = {
  id: number;
  name_uk: string;
  name_en: string | null;
  description_short_uk: string;
  description_short_en: string | null;
  description_long_uk: string;
  description_long_en: string | null;
  difficulty_level_uk: string;
  difficulty_level_en: string;
  movements_count?: number;
  created_at: Date;
  updated_at: Date;
};