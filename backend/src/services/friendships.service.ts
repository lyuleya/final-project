import { BadRequestError, ConflictError, NotFoundError } from '../errors/http-errors.js';
import { friendshipsRepository } from '../repositories/friendships.repository.js';
import { usersRepository } from '../repositories/users.repository.js';
import type { FriendshipStatus } from '../types/friendships.types.js';
import { achievementsService } from './achievements.service.js';
import { achievementsRepository } from '../repositories/achievements.repository.js';
import { challengesRepository } from '../repositories/challenges.repository.js';

export const friendshipsService = {
  async sendRequest(requesterUserId: number, addresseeUserId: number) {
    if (requesterUserId === addresseeUserId) {
      throw new BadRequestError('You cannot send a friend request to yourself');
    }

    const targetUser = await usersRepository.findById(addresseeUserId);

    if (!targetUser) {
      throw new NotFoundError('Target user not found');
    }

    const existingDirectRequest = await friendshipsRepository.findByUsers(
      requesterUserId,
      addresseeUserId,
    );

    const existingReverseRequest = await friendshipsRepository.findReverseByUsers(
      requesterUserId,
      addresseeUserId,
    );

    const existingRelation = existingDirectRequest ?? existingReverseRequest;

    if (existingRelation) {
      if (existingRelation.status === 'accepted') {
        throw new ConflictError('User is already your friend');
      }

      if (existingRelation.status === 'rejected') {
        await friendshipsRepository.deleteById(existingRelation.id);
        return friendshipsRepository.create(requesterUserId, addresseeUserId);
      }

      if (existingRelation.requester_user_id === requesterUserId) {
        throw new ConflictError('Friend request already exists');
      }

      throw new ConflictError('Incoming friend request already exists');
    }

    return friendshipsRepository.create(requesterUserId, addresseeUserId);
  },

  async searchUsers(currentUserId: number, query: string) {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
      return [];
    }

    return usersRepository.searchUsers(normalizedQuery, currentUserId);
  },

  getIncomingRequests(userId: number) {
    return friendshipsRepository.findIncomingRequests(userId);
  },

  async respondToRequest(
    friendshipId: number,
    currentUserId: number,
    status: Extract<FriendshipStatus, 'accepted' | 'rejected'>,
  ) {
    const friendship = await friendshipsRepository.findById(friendshipId);

    if (!friendship) {
      throw new NotFoundError('Friend request not found');
    }

    if (friendship.addressee_user_id !== currentUserId) {
      throw new BadRequestError('You cannot respond to this friend request');
    }

    if (friendship.status !== 'pending') {
      throw new ConflictError('Friend request is not pending');
    }

    const updated = await friendshipsRepository.updateStatus(friendshipId, status);

    if (status !== 'accepted') {
      return {
        friendship: updated,
        newAchievements: [],
        requesterAchievements: [],
        addresseeAchievements: [],
      };
    }

    const [newRequesterKeys, newAddresseeKeys] = await Promise.all([
      achievementsService.checkSocialAchievements(friendship.requester_user_id),
      achievementsService.checkSocialAchievements(friendship.addressee_user_id),
    ]);

    const [requesterAchievements, addresseeAchievements] = await Promise.all([
      newRequesterKeys.length > 0
        ? achievementsRepository.findByKeys(newRequesterKeys)
        : Promise.resolve([]),
      newAddresseeKeys.length > 0
        ? achievementsRepository.findByKeys(newAddresseeKeys)
        : Promise.resolve([]),
    ]);

    const allKeys = [...new Set([...newRequesterKeys, ...newAddresseeKeys])];
    const newAchievements =
      allKeys.length > 0 ? await achievementsRepository.findByKeys(allKeys) : [];

    return { friendship: updated, newAchievements, requesterAchievements, addresseeAchievements };
  },

  async getFriends(userId: number) {
    const friendships = await friendshipsRepository.findAcceptedFriendships(userId);

    const friendIds = friendships.map((friendship) =>
      friendship.requester_user_id === userId
        ? friendship.addressee_user_id
        : friendship.requester_user_id,
    );

    if (friendIds.length === 0) {
      return [];
    }

    return usersRepository.findByIds(friendIds);
  },

  getOutgoingRequests(userId: number) {
    return friendshipsRepository.findOutgoingRequests(userId);
  },

  /**
   * Removes a friend and cancels any pending duels between the two users.
   * Returns the number of cancelled duels.
   */
  async removeFriend(currentUserId: number, friendUserId: number): Promise<number> {
    if (currentUserId === friendUserId) {
      throw new BadRequestError('You cannot remove yourself from friends');
    }

    const relation = await friendshipsRepository.findAnyRelationBetweenUsers(
      currentUserId,
      friendUserId,
    );

    if (!relation || relation.status !== 'accepted') {
      throw new NotFoundError('Friend not found');
    }

    await friendshipsRepository.deleteById(relation.id);

    const [pendingCancelled, activeCancelled] = await Promise.all([
      challengesRepository.cancelPendingDuelsBetweenUsers(currentUserId, friendUserId),
      challengesRepository.cancelActiveDuelsBetweenUsers(currentUserId, friendUserId),
    ]);

    return pendingCancelled + activeCancelled;
  },
};
