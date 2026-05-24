import { describe, expect, it } from 'vitest';
import type { AchievementDto } from '../../src/features/profile/types/achievements.types';
import type { PublicUser } from '../../src/features/auth/types/auth.types';
import type { Conversation, Message } from '../../src/features/chat/types/chat.types';
import type { FriendshipRequest } from '../../src/features/friends/types/friendship.types';
import {
  buildChatListItems,
  createFriendIds,
  createIncomingRequestMap,
  createPendingRequestUserIds,
  getErrorMessage,
  getNewAchievements,
  mapMessagesToListItems,
} from '../../src/features/chat/utils/chat-page.utils';

const friends: PublicUser[] = [
  { id: 1, name: 'Людмила', nickname: 'liudmyla', email: 'liudmyla@example.com', preferred_language: 'uk', created_at: 'now', updated_at: 'now' },
  { id: 2, name: 'Олена', nickname: 'olena', email: 'olena@example.com', preferred_language: 'uk', created_at: 'now', updated_at: 'now' },
];

const conversations: Conversation[] = [
  {
    id: 10,
    other_user_id: 1,
    other_user_name: 'Людмила',
    other_user_nickname: 'liudmyla',
    last_message_text: 'Hello',
    last_message_created_at: '2026-05-22T10:00:00.000Z',
    unread_count: '2',
    created_at: 'now',
    updated_at: 'now',
  },
  {
    id: 20,
    other_user_id: 3,
    other_user_name: 'Максим',
    other_user_nickname: 'max',
    last_message_text: 'Older',
    last_message_created_at: '2026-05-21T10:00:00.000Z',
    unread_count: 0,
    created_at: 'now',
    updated_at: 'now',
  },
];

describe('chat page utils', () => {
  it('builds sorted chat sidebar items for friends and existing non-friend conversations', () => {
    const items = buildChatListItems({
      conversations,
      friends,
      friendIds: createFriendIds(friends),
      searchValue: '',
    });

    expect(items).toEqual([
      expect.objectContaining({ userId: 1, conversationId: 10, unreadCount: 2, isFriend: true }),
      expect.objectContaining({ userId: 3, conversationId: 20, isFriend: false }),
      expect.objectContaining({ userId: 2, conversationId: null, unreadCount: 0, isFriend: true }),
    ]);
  });

  it('filters sidebar items by name or nickname', () => {
    const items = buildChatListItems({
      conversations,
      friends,
      friendIds: createFriendIds(friends),
      searchValue: 'olen',
    });

    expect(items).toHaveLength(1);
    expect(items[0]?.nickname).toBe('olena');
  });

  it('maps messages and adds date separators when the day changes', () => {
    const messages: Message[] = [
      { id: 1, conversation_id: 1, sender_user_id: 7, text: 'First', created_at: '2026-05-22T10:00:00.000Z', updated_at: '2026-05-22T10:00:00.000Z' },
      { id: 2, conversation_id: 1, sender_user_id: 8, text: 'Second', created_at: '2026-05-22T11:00:00.000Z', updated_at: '2026-05-22T11:00:00.000Z' },
      { id: 3, conversation_id: 1, sender_user_id: 7, text: 'Third', created_at: '2026-05-23T10:00:00.000Z', updated_at: '2026-05-23T10:00:00.000Z' },
    ];

    expect(mapMessagesToListItems(messages, 7)).toEqual([
      expect.objectContaining({ id: 1, isMyMessage: true, showDateSeparator: true }),
      expect.objectContaining({ id: 2, isMyMessage: false, showDateSeparator: false }),
      expect.objectContaining({ id: 3, isMyMessage: true, showDateSeparator: true }),
    ]);
  });

  it('creates request and friend lookup collections', () => {
    const requests: FriendshipRequest[] = [
      { id: 1, requester_user_id: 4, addressee_user_id: 9, requester_name: 'A', requester_nickname: 'a', addressee_name: 'B', addressee_nickname: 'b', status: 'pending', created_at: 'now', updated_at: 'now' },
      { id: 2, requester_user_id: 5, addressee_user_id: 9, requester_name: 'C', requester_nickname: 'c', addressee_name: 'B', addressee_nickname: 'b', status: 'accepted', created_at: 'now', updated_at: 'now' },
    ];

    expect(createIncomingRequestMap(requests).get(4)).toBe(1);
    expect(createIncomingRequestMap(requests).has(5)).toBe(false);
    expect(createPendingRequestUserIds(requests).has(9)).toBe(true);
    expect(createFriendIds(friends)).toEqual(new Set([1, 2]));
  });

  it('normalizes optional achievements and error messages', () => {
    const achievements: AchievementDto[] = [
      { id: 1, key: 'first_move', name_uk: 'Перший рух', name_en: 'First move', description_uk: null, description_en: null, category: 'moves', threshold: 1, unlocked_at: null },
    ];

    expect(getNewAchievements(achievements)).toBe(achievements);
    expect(getNewAchievements(undefined)).toEqual([]);
    expect(getErrorMessage(new Error('Failed'), 'Fallback')).toBe('Failed');
    expect(getErrorMessage('Failed', 'Fallback')).toBe('Fallback');
  });
});
