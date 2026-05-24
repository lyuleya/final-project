export type UserMovementProgress = {
  id: number;
  user_id: number;
  movement_id: number;
  is_completed: boolean;
  completed_at: Date | null;
  created_at: Date;
  updated_at: Date;
};