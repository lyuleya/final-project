import { db } from '../config/db.js';
import type { FriendshipStatus } from '../types/friendships.types.js';

const FRIENDSHIPS_TABLE = 'friendships';

export const friendshipsRepository = {
  findByUsers(requesterUserId: number, addresseeUserId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where({
        requester_user_id: requesterUserId,
        addressee_user_id: addresseeUserId,
      })
      .first();
  },

  findReverseByUsers(requesterUserId: number, addresseeUserId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where({
        requester_user_id: addresseeUserId,
        addressee_user_id: requesterUserId,
      })
      .first();
  },

  findIncomingRequests(userId: number) {
    return db(FRIENDSHIPS_TABLE)
      .join('users', 'friendships.requester_user_id', 'users.id')
      .select(
        'friendships.id',
        'friendships.requester_user_id',
        'friendships.addressee_user_id',
        'friendships.status',
        'friendships.created_at',
        'friendships.updated_at',
        'users.name as requester_name',
        'users.nickname as requester_nickname',
      )
      .where({
        'friendships.addressee_user_id': userId,
        'friendships.status': 'pending',
      })
      .orderBy('friendships.created_at', 'desc');
  },

  async create(requesterUserId: number, addresseeUserId: number) {
    const [friendship] = await db(FRIENDSHIPS_TABLE)
      .insert({
        requester_user_id: requesterUserId,
        addressee_user_id: addresseeUserId,
        status: 'pending',
      })
      .returning('*');

    return friendship;
  },

  findById(friendshipId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where({ id: friendshipId })
      .first();
  },

  async updateStatus(friendshipId: number, status: Extract<FriendshipStatus, 'accepted' | 'rejected'>) {
    const [updatedFriendship] = await db(FRIENDSHIPS_TABLE)
      .where({ id: friendshipId })
      .update({
        status,
        updated_at: db.fn.now(),
      })
      .returning('*');

    return updatedFriendship;
  },

  findAcceptedFriendships(userId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where((builder) => {
        builder
          .where({ requester_user_id: userId })
          .orWhere({ addressee_user_id: userId });
      })
      .andWhere({ status: 'accepted' })
      .orderBy('updated_at', 'desc');
  },

  findOutgoingRequests(userId: number) {
    return db(FRIENDSHIPS_TABLE)
      .join('users', 'friendships.addressee_user_id', 'users.id')
      .select(
        'friendships.id',
        'friendships.requester_user_id',
        'friendships.addressee_user_id',
        'friendships.status',
        'friendships.created_at',
        'friendships.updated_at',
        'users.name as addressee_name',
        'users.nickname as addressee_nickname',
      )
      .where({ 'friendships.requester_user_id': userId })
      .orderBy('friendships.created_at', 'desc');
  },

  findAnyRelationBetweenUsers(userId: number, otherUserId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where((builder) => {
        builder
          .where({
            requester_user_id: userId,
            addressee_user_id: otherUserId,
          })
          .orWhere({
            requester_user_id: otherUserId,
            addressee_user_id: userId,
          });
      })
      .first();
  },

  findRelationsByUserAndOtherUserIds(userId: number, otherUserIds: number[]) {
    if (otherUserIds.length === 0) {
      return Promise.resolve([]);
    }

    return db(FRIENDSHIPS_TABLE)
      .where((builder) => {
        builder
          .where((queryBuilder) => {
            queryBuilder
              .where('requester_user_id', userId)
              .whereIn('addressee_user_id', otherUserIds);
          })
          .orWhere((queryBuilder) => {
            queryBuilder
              .where('addressee_user_id', userId)
              .whereIn('requester_user_id', otherUserIds);
          });
      });
  },

  deleteById(friendshipId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where({ id: friendshipId })
      .del();
  },

  findAcceptedRelationBetweenUsers(userId: number, otherUserId: number) {
    return db(FRIENDSHIPS_TABLE)
      .where((builder) => {
        builder
          .where({
            requester_user_id: userId,
            addressee_user_id: otherUserId,
            status: 'accepted',
          })
          .orWhere({
            requester_user_id: otherUserId,
            addressee_user_id: userId,
            status: 'accepted',
          });
      })
      .first();
  },
};