export type DanceBase = {
  id: number;
  name_uk: string;
  name_en: string | null;
  description_short_uk: string;
  description_short_en: string | null;
  description_long_uk: string;
  description_long_en: string | null;
  difficulty_level_uk: string;
  difficulty_level_en: string;
  created_at: string;
  updated_at: string;
};

export type DanceDto = DanceBase & {
  movements_count: number | string;
};

export type DanceDetails = DanceBase;

export type Movement = {
  id: number;
  dance_id: number;
  movement_name_uk: string;
  movement_name_en: string | null;
  difficulty_level_uk: string;
  difficulty_level_en: string;

  steps_leader_uk: string[] | null;
  steps_leader_en: string[] | null;
  steps_follower_uk: string[] | null;
  steps_follower_en: string[] | null;
  tip_uk: string | null;
  tip_en: string | null;

  rhythm: string | null;
  direction_uk: string | null;
  direction_en: string | null;

  created_at: string;
  updated_at: string;
};