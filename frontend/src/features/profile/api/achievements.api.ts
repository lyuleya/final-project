import type { AchievementDto } from '../types/achievements.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';

export async function getMyAchievements(): Promise<AchievementDto[]> {
  return authorizedFetchJson<AchievementDto[]>(
    `${API_BASE_URL}/achievements/me`,
  );
}