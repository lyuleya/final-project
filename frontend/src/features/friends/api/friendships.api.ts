import type { AchievementDto } from '../../profile/types/achievements.types';
import type { PublicUser } from '../../auth/types/auth.types';
import type { FriendshipRequest } from '../types/friendship.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';

type SendFriendRequestResponse = {
  success: boolean;
};

type RejectFriendRequestResponse = {
  success: boolean;
};

export type AcceptFriendResponse = {
  friendship: unknown;
  newAchievements: AchievementDto[];
};

export async function sendFriendRequest(
  addresseeUserId: number,
): Promise<SendFriendRequestResponse> {
  return authorizedFetchJson<SendFriendRequestResponse>(
    `${API_BASE_URL}/friendships/request`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ addressee_user_id: addresseeUserId }),
    },
  );
}

export async function getIncomingFriendRequests(): Promise<FriendshipRequest[]> {
  return authorizedFetchJson<FriendshipRequest[]>(
    `${API_BASE_URL}/friendships/requests/incoming`,
  );
}

export async function getOutgoingFriendRequests(): Promise<FriendshipRequest[]> {
  return authorizedFetchJson<FriendshipRequest[]>(
    `${API_BASE_URL}/friendships/requests/outgoing`,
  );
}

export async function getFriends(): Promise<PublicUser[]> {
  return authorizedFetchJson<PublicUser[]>(
    `${API_BASE_URL}/friendships/friends`,
  );
}

export async function acceptFriendRequest(
  friendshipId: number,
): Promise<AcceptFriendResponse> {
  return authorizedFetchJson<AcceptFriendResponse>(
    `${API_BASE_URL}/friendships/${friendshipId}/accept`,
    {
      method: 'PATCH',
    },
  );
}

export async function rejectFriendRequest(
  friendshipId: number,
): Promise<RejectFriendRequestResponse> {
  return authorizedFetchJson<RejectFriendRequestResponse>(
    `${API_BASE_URL}/friendships/${friendshipId}/reject`,
    {
      method: 'PATCH',
    },
  );
}

export async function removeFriend(friendUserId: number): Promise<void> {
  await authorizedFetchJson<unknown>(
    `${API_BASE_URL}/friendships/friends/${friendUserId}`,
    {
      method: 'DELETE',
    },
  );
}