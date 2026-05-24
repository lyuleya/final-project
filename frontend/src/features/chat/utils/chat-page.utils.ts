import type { ChatSidebarItem } from '../components/ChatSidebar';
import type { AchievementDto } from '../../profile/types/achievements.types';
import type { PublicUser } from '../../auth/types/auth.types';
import type { Conversation, Message } from '../types/chat.types';
import type { FriendshipRequest } from '../../friends/types/friendship.types';

export type ChatMessageListItem = {
  id: number;
  text: string;
  createdAt: string;
  isMyMessage: boolean;
  showDateSeparator: boolean;
  dateLabel: string;
};

type BuildChatListItemsParams = {
  conversations: Conversation[];
  friends: PublicUser[];
  friendIds: Set<number>;
  searchValue: string;
};

export function buildChatListItems({
  conversations,
  friends,
  friendIds,
  searchValue,
}: BuildChatListItemsParams): ChatSidebarItem[] {
  const normalizedSearchValue = searchValue.trim().toLowerCase();

  const friendItems = friends.map((friend): ChatSidebarItem => {
    const existingConversation = conversations.find((conversation) => {
      return conversation.other_user_id === friend.id;
    });

    return {
      userId: friend.id,
      name: friend.name,
      nickname: friend.nickname,
      conversationId: existingConversation?.id ?? null,
      lastMessageText: existingConversation?.last_message_text ?? null,
      lastMessageCreatedAt: existingConversation?.last_message_created_at ?? null,
      unreadCount: Number(existingConversation?.unread_count ?? 0),
      isFriend: true,
    };
  });

  const nonFriendConversationItems = conversations
    .filter((conversation) => !friendIds.has(conversation.other_user_id))
    .map((conversation): ChatSidebarItem => ({
      userId: conversation.other_user_id,
      name: conversation.other_user_name,
      nickname: conversation.other_user_nickname,
      conversationId: conversation.id,
      lastMessageText: conversation.last_message_text ?? null,
      lastMessageCreatedAt: conversation.last_message_created_at ?? null,
      unreadCount: Number(conversation.unread_count ?? 0),
      isFriend: false,
    }));

  return [...friendItems, ...nonFriendConversationItems]
    .filter((item) => {
      if (!normalizedSearchValue) {
        return true;
      }

      return (
        item.name.toLowerCase().includes(normalizedSearchValue) ||
        item.nickname.toLowerCase().includes(normalizedSearchValue)
      );
    })
    .sort((firstItem, secondItem) => {
      if (firstItem.lastMessageCreatedAt && secondItem.lastMessageCreatedAt) {
        return (
          new Date(secondItem.lastMessageCreatedAt).getTime() -
          new Date(firstItem.lastMessageCreatedAt).getTime()
        );
      }

      if (firstItem.lastMessageCreatedAt) {
        return -1;
      }

      if (secondItem.lastMessageCreatedAt) {
        return 1;
      }

      return firstItem.name.localeCompare(secondItem.name);
    });
}

export function mapMessagesToListItems(
  messages: Message[],
  currentUserId?: number,
): ChatMessageListItem[] {
  return messages.map((message, index) => {
    const previousMessage = messages[index - 1];

    const currentDate = new Date(message.created_at).toLocaleDateString();
    const previousDate = previousMessage
      ? new Date(previousMessage.created_at).toLocaleDateString()
      : null;

    return {
      id: message.id,
      text: message.text,
      createdAt: message.created_at,
      isMyMessage: message.sender_user_id === currentUserId,
      showDateSeparator: currentDate !== previousDate,
      dateLabel: currentDate,
    };
  });
}

export function createIncomingRequestMap(
  requests: FriendshipRequest[],
): Map<number, number> {
  return new Map(
    requests
      .filter((request) => request.status === 'pending')
      .map((request) => [request.requester_user_id, request.id]),
  );
}

export function createPendingRequestUserIds(
  requests: FriendshipRequest[],
): Set<number> {
  return new Set(
    requests
      .filter((request) => request.status === 'pending')
      .map((request) => request.addressee_user_id),
  );
}

export function createFriendIds(friends: PublicUser[]): Set<number> {
  return new Set(friends.map((friend) => friend.id));
}

export function getNewAchievements(
  achievements: AchievementDto[] | undefined,
): AchievementDto[] {
  return achievements ?? [];
}

export function getErrorMessage(error: unknown, fallbackMessage: string): string {
  return error instanceof Error ? error.message : fallbackMessage;
}