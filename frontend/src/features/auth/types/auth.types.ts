export type SupportedLanguage = 'uk' | 'en';

export type PublicUser = {
  id: number;
  email: string;
  nickname: string;
  name: string;
  preferred_language: SupportedLanguage;
  created_at: string;
  updated_at: string;
};

export type LoginRequestDto = {
  email: string;
  password: string;
};

export type RegisterRequestDto = {
  email: string;
  password: string;
  nickname: string;
  name: string;
  preferred_language?: SupportedLanguage;
};

export type AuthResponseDto = {
  user: PublicUser;
  token: string;
};

export type FriendshipStatus =
  | 'none'
  | 'pending_outgoing'
  | 'pending_incoming'
  | 'accepted'
  | 'rejected';

export type FriendshipDirection = 'incoming' | 'outgoing' | null;

export type SearchUserResult = PublicUser & {
  friendship_status: FriendshipStatus;
  friendship_direction: FriendshipDirection;
};