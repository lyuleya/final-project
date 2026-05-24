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
  created_at: Date;
  updated_at: Date;
  dance_targets?: ChallengeDanceTarget[];
};

export type ChallengeDuel = {
  id: number;
  template_id: number;
  initiator_id: number;
  opponent_id: number;
  status: DuelStatus;
  started_at: Date | null;
  ends_at: Date | null;
  winner_id: number | null;
  created_at: Date;
  updated_at: Date;
};

export type CreateCustomTemplateDto = {
  type: ChallengeType;
  title_uk: string;
  title_en: string;
  dance_id?: number;
  moves_target?: number;
  duration_days: number;
  dance_targets?: Pick<ChallengeDanceTarget, 'dance_id' | 'moves_target'>[];
};

export type CreateDuelDto = {
  template_id: number;
  opponent_id: number;
};

export type DuelWithDetails = ChallengeDuel & {
  template: ChallengeTemplate;
  initiator: { id: number; username: string };
  opponent: { id: number; username: string };
  winner: { id: number; username: string } | null;
};

export type DuelProgress = {
  duel_id: number;
  initiator_progress: number;
  opponent_progress: number;
  goal: number;
};