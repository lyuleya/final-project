import type { AchievementDto } from '../../profile/types/achievements.types';
import type { UserMovementProgress } from '../types/progress.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';

export type MarkCompletedResponse = {
  progress: UserMovementProgress;
  newAchievements: AchievementDto[];
};

export type ProgressSummaryItem = {
  dance_id: number;
  completed: number;
};

export async function getDanceProgress(
  danceId: number,
): Promise<UserMovementProgress[]> {
  return authorizedFetchJson<UserMovementProgress[]>(
    `${API_BASE_URL}/progress/dances/${danceId}`,
  );
}

export async function markMovementCompleted(
  movementId: number,
): Promise<MarkCompletedResponse> {
  return authorizedFetchJson<MarkCompletedResponse>(
    `${API_BASE_URL}/progress/movements/${movementId}/complete`,
    {
      method: 'PATCH',
    },
  );
}

export async function markMovementIncomplete(
  movementId: number,
): Promise<unknown> {
  return authorizedFetchJson<unknown>(
    `${API_BASE_URL}/progress/movements/${movementId}/incomplete`,
    {
      method: 'PATCH',
    },
  );
}

export async function getProgressSummary(): Promise<ProgressSummaryItem[]> {
  return authorizedFetchJson<ProgressSummaryItem[]>(
    `${API_BASE_URL}/progress/summary`,
  );
}