import type { SupportedLanguage } from '../../auth/types/auth.types';

export type UpdateCurrentUserDto = {
  name: string;
  nickname: string;
  preferred_language: SupportedLanguage;
  email?: string;
  current_password?: string;
  new_password?: string;
};

export type CurrentUserStats = {
  completed_movements_count: number;
  completed_dances_count: number;
  friends_count: number;
};