import type { UserAnalytics } from '../types/analytics.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';

export async function getMyAnalytics(): Promise<UserAnalytics> {
  return authorizedFetchJson<UserAnalytics>(
    `${API_BASE_URL}/users/me/analytics`,
  );
}