import type { AchievementDto } from '../../profile/types/achievements.types';
import type { Conversation, Message } from '../types/chat.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';

export type SendMessageResponse = {
  message: Message;
  newAchievements: AchievementDto[];
};

type SuccessResponse = {
  success: boolean;
};

export async function sendMessage(
  conversationId: number,
  text: string,
): Promise<SendMessageResponse> {
  return authorizedFetchJson<SendMessageResponse>(
    `${API_BASE_URL}/chat/conversations/${conversationId}/messages`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    },
  );
}

export async function getOrCreateDirectConversation(
  otherUserId: number,
): Promise<Conversation> {
  return authorizedFetchJson<Conversation>(
    `${API_BASE_URL}/chat/direct/${otherUserId}`,
    {
      method: 'POST',
    },
  );
}

export async function getMyConversations(): Promise<Conversation[]> {
  return authorizedFetchJson<Conversation[]>(
    `${API_BASE_URL}/chat/conversations`,
  );
}

export async function getConversationMessages(
  conversationId: number,
): Promise<Message[]> {
  return authorizedFetchJson<Message[]>(
    `${API_BASE_URL}/chat/conversations/${conversationId}/messages`,
  );
}

export async function markConversationAsRead(
  conversationId: number,
): Promise<void> {
  await authorizedFetchJson<SuccessResponse>(
    `${API_BASE_URL}/chat/conversations/${conversationId}/read`,
    {
      method: 'PATCH',
    },
  );
}