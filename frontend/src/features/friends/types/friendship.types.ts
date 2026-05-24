export type FriendshipRequest = {
  id: number;
  requester_user_id: number;
  addressee_user_id: number;
  status: 'pending' | 'accepted' | 'rejected';
  created_at: string;
  updated_at: string;
  requester_name: string;
  requester_nickname: string;
  addressee_name?: string;
  addressee_nickname?: string;
};