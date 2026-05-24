export type ChallengeType = 'dance_completion' | 'moves_count' | 'mixed_moves';

export type DuelStatus = 'pending' | 'active' | 'completed' | 'declined' | 'expired' | 'cancelled';

export type ChallengeDanceTarget = {
  id: number;
  template_id: number;
  dance_id: number;
  moves_target: number;
};

export type ChallengeTemplate = {
  id: number;
  creator_id: number | null;
  type: ChallengeType;
  title_uk: string;
  title_en: string;
  dance_id: number | null;
  moves_target: number | null;
  duration_days: number;
  created_at: string;
  updated_at: string;
  dance_targets?: ChallengeDanceTarget[];
};

export type DuelParticipant = {
  id: number;
  username: string;
};

export type ChallengeDuel = {
  id: number;
  template_id: number;
  template_type: ChallengeType;
  template_title_uk: string;
  template_title_en: string;
  template_dance_id: number | null;
  template_moves_target: number | null;
  template_duration_days: number;
  template_dance_targets?: ChallengeDanceTarget[];
  initiator_id: number;
  initiator_username: string;
  opponent_id: number;
  opponent_username: string;
  status: DuelStatus;
  started_at: string | null;
  ends_at: string | null;
  winner_id: number | null;
  winner_username: string | null;
  created_at: string;
  updated_at: string;
};

export type DuelProgress = {
  duel_id: number;
  initiator_progress: number;
  opponent_progress: number;
  goal: number;
};

export type CreateDuelDto = {
  template_id: number;
  opponent_id: number;
};

export type CreateTemplateDto = {
  type: ChallengeType;
  title_uk: string;
  title_en: string;
  dance_id?: number;
  moves_target?: number;
  duration_days: number;
  dance_targets?: Pick<ChallengeDanceTarget, 'dance_id' | 'moves_target'>[];
};