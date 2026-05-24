export type UserMovementProgress = {
  id: number;
  user_id: number;
  movement_id: number;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};