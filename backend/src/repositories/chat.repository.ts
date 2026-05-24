import { db } from '../config/db.js';
import type { Conversation, Message } from '../types/chat.types.js';

const CONVERSATIONS_TABLE = 'conversations';
const PARTICIPANTS_TABLE = 'conversation_participants';
const MESSAGES_TABLE = 'messages';

export const chatRepository = {
  async createConversation(): Promise<Conversation> {
    const [conversation] = await db(CONVERSATIONS_TABLE)
      .insert({})
      .returning('*');

    return conversation;
  },

  async addParticipant(conversationId: number, userId: number) {
    await db(PARTICIPANTS_TABLE).insert({
      conversation_id: conversationId,
      user_id: userId,
    });
  },

  findDirectConversationBetweenUsers(userId: number, otherUserId: number) {
    return db(`${PARTICIPANTS_TABLE} as cp1`)
      .join(`${PARTICIPANTS_TABLE} as cp2`, 'cp1.conversation_id', 'cp2.conversation_id')
      .join(CONVERSATIONS_TABLE, 'cp1.conversation_id', `${CONVERSATIONS_TABLE}.id`)
      .select(`${CONVERSATIONS_TABLE}.*`)
      .where('cp1.user_id', userId)
      .andWhere('cp2.user_id', otherUserId)
      .groupBy(`${CONVERSATIONS_TABLE}.id`)
      .havingRaw('COUNT(DISTINCT cp1.user_id) = 1')
      .first();
  },

  async createDirectConversation(userId: number, otherUserId: number): Promise<Conversation> {
    return db.transaction(async (trx) => {
      const [conversation] = await trx(CONVERSATIONS_TABLE)
        .insert({})
        .returning('*');

      await trx(PARTICIPANTS_TABLE).insert([
        { conversation_id: conversation.id, user_id: userId },
        { conversation_id: conversation.id, user_id: otherUserId },
      ]);

      return conversation;
    });
  },

  getUserConversations(userId: number) {
    return db(`${PARTICIPANTS_TABLE} as current_participant`)
      .join(
        `${CONVERSATIONS_TABLE} as conversations`,
        'current_participant.conversation_id',
        'conversations.id',
      )
      .join(
        `${PARTICIPANTS_TABLE} as other_participant`,
        'current_participant.conversation_id',
        'other_participant.conversation_id',
      )
      .join('users', 'other_participant.user_id', 'users.id')
      .leftJoin(
        db(`${MESSAGES_TABLE}`)
          .select(
            'conversation_id',
            'text as last_message_text',
            'created_at as last_message_created_at',
          )
          .whereIn(
            'id',
            db(MESSAGES_TABLE)
              .select(db.raw('MAX(id)'))
              .groupBy('conversation_id'),
          )
          .as('last_message'),
        'conversations.id',
        'last_message.conversation_id',
      )
      .select(
        'conversations.id',
        'conversations.created_at',
        'conversations.updated_at',
        'users.id as other_user_id',
        'users.name as other_user_name',
        'users.nickname as other_user_nickname',
        'last_message.last_message_text',
        'last_message.last_message_created_at',
        db.raw(
          `(
          SELECT COUNT(*)
          FROM messages unread_messages
          LEFT JOIN conversation_read_states read_state
            ON read_state.conversation_id = unread_messages.conversation_id
            AND read_state.user_id = ?
          WHERE unread_messages.conversation_id = conversations.id
            AND unread_messages.sender_user_id != ?
            AND unread_messages.id > COALESCE(read_state.last_read_message_id, 0)
        ) as unread_count`,
          [userId, userId],
        ),
      )
      .where('current_participant.user_id', userId)
      .andWhereNot('other_participant.user_id', userId)
      .orderBy('conversations.updated_at', 'desc');
  },

  isUserParticipant(conversationId: number, userId: number) {
    return db(PARTICIPANTS_TABLE)
      .where({
        conversation_id: conversationId,
        user_id: userId,
      })
      .first();
  },

  getConversationMessages(conversationId: number): Promise<Message[]> {
    return db(MESSAGES_TABLE)
      .select('*')
      .where({ conversation_id: conversationId })
      .orderBy('created_at', 'asc');
  },

  findLastMessageByConversationId(conversationId: number): Promise<Message | undefined> {
    return db(MESSAGES_TABLE)
      .select('*')
      .where({ conversation_id: conversationId })
      .orderBy('id', 'desc')
      .first();
  },

  async createMessage(
    conversationId: number,
    senderUserId: number,
    text: string,
  ): Promise<Message> {
    return db.transaction(async (trx) => {
      const [message] = await trx(MESSAGES_TABLE)
        .insert({
          conversation_id: conversationId,
          sender_user_id: senderUserId,
          text,
        })
        .returning('*');

      await trx(CONVERSATIONS_TABLE)
        .where({ id: conversationId })
        .update({ updated_at: db.fn.now() });

      return message;
    });
  },

  getConversationParticipants(conversationId: number) {
    return db(PARTICIPANTS_TABLE)
      .select('*')
      .where({ conversation_id: conversationId });
  },
};