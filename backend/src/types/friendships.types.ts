export type FriendshipStatus = 'pending' | 'accepted' | 'rejected';

export type SendFriendRequestDto = {
  addressee_user_id: number;
};