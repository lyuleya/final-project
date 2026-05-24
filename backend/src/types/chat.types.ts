export type Conversation = {
  id: number;
  created_at: Date;
  updated_at: Date;
};

export type ConversationParticipant = {
  id: number;
  conversation_id: number;
  user_id: number;
  created_at: Date;
};

export type Message = {
  id: number;
  conversation_id: number;
  sender_user_id: number;
  text: string;
  created_at: Date;
  updated_at: Date;
};