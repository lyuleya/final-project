import type { PublicUser, SearchUserResult } from '../../auth/types/auth.types';
import type {
  CurrentUserStats,
  UpdateCurrentUserDto,
} from '../types/user-profile.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';

export async function searchUsers(query: string): Promise<SearchUserResult[]> {
  return authorizedFetchJson<SearchUserResult[]>(
    `${API_BASE_URL}/friendships/search-users?query=${encodeURIComponent(query)}`,
  );
}

export async function updateCurrentUser(
  payload: UpdateCurrentUserDto,
): Promise<PublicUser> {
  return authorizedFetchJson<PublicUser>(`${API_BASE_URL}/users/me`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}

export async function getMyStats(): Promise<CurrentUserStats> {
  return authorizedFetchJson<CurrentUserStats>(
    `${API_BASE_URL}/users/me/stats`,
  );
}