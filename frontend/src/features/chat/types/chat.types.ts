export type Conversation = {
  id: number;
  created_at: string;
  updated_at: string;
  other_user_id: number;
  other_user_name: string;
  other_user_nickname: string;
  last_message_text: string | null;
  last_message_created_at: string | null;
  unread_count: number | string;
};

export type Message = {
  id: number;
  conversation_id: number;
  sender_user_id: number;
  text: string;
  created_at: string;
  updated_at: string;
};