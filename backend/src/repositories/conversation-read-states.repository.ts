import { db } from '../config/db.js';

const CONVERSATION_READ_STATES_TABLE = 'conversation_read_states';

export const conversationReadStatesRepository = {
  async markConversationAsRead(
    conversationId: number,
    userId: number,
    lastReadMessageId: number | null,
  ) {
    const [readState] = await db(CONVERSATION_READ_STATES_TABLE)
      .insert({
        conversation_id: conversationId,
        user_id: userId,
        last_read_message_id: lastReadMessageId,
        read_at: db.fn.now(),
      })
      .onConflict(['conversation_id', 'user_id'])
      .merge({
        last_read_message_id: lastReadMessageId,
        read_at: db.fn.now(),
      })
      .returning('*');

    return readState;
  },
};