import type { NextFunction, Request, Response } from 'express';
import { friendshipsService } from '../services/friendships.service.js';
import { challengesService } from '../services/challenges.service.js';
import { usersRepository } from '../repositories/users.repository.js';
import { parseIdOrThrow } from '../utils/parse-id.js';
import { getIo } from '../socket/socket.js';

export const friendshipsController = {
  async sendRequest(request: Request, response: Response, next: NextFunction) {
    try {
      const addresseeUserId = parseIdOrThrow(
        request.body.addressee_user_id,
        'addressee user id',
      );

      const friendship = await friendshipsService.sendRequest(
        request.userId,
        addresseeUserId,
      );

      const incomingRequests = await friendshipsService.getIncomingRequests(addresseeUserId);
      getIo().to(`user:${addresseeUserId}`).emit('friendship:requests_updated', {
        incomingRequests,
      });

      response.status(201).json(friendship);
    } catch (error) {
      next(error);
    }
  },

  async searchUsers(request: Request, response: Response, next: NextFunction) {
    try {
      const query =
        typeof request.query.query === 'string' ? request.query.query : '';

      const users = await friendshipsService.searchUsers(request.userId, query);

      response.json(users);
    } catch (error) {
      next(error);
    }
  },

  async getIncomingRequests(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const requests = await friendshipsService.getIncomingRequests(request.userId);
      response.json(requests);
    } catch (error) {
      next(error);
    }
  },

  async acceptRequest(request: Request, response: Response, next: NextFunction) {
    try {
      const friendshipId = parseIdOrThrow(request.params.friendshipId, 'friendship id');

      const { friendship, requesterAchievements, addresseeAchievements } =
        await friendshipsService.respondToRequest(friendshipId, request.userId, 'accepted');

      const io = getIo();

      const [requesterFriends, addresseeFriends, addresseeIncoming] = await Promise.all([
        friendshipsService.getFriends(friendship.requester_user_id),
        friendshipsService.getFriends(friendship.addressee_user_id),
        friendshipsService.getIncomingRequests(friendship.addressee_user_id),
      ]);

      io.to(`user:${friendship.requester_user_id}`).emit('friendship:updated', { friends: requesterFriends });
      io.to(`user:${friendship.addressee_user_id}`).emit('friendship:updated', { friends: addresseeFriends });
      io.to(`user:${friendship.addressee_user_id}`).emit('friendship:requests_updated', { incomingRequests: addresseeIncoming });
      io.to(`user:${friendship.requester_user_id}`).emit('friendship:request_accepted', { friendshipId: friendship.id });

      if (requesterAchievements.length > 0) {
        io.to(`user:${friendship.requester_user_id}`).emit('achievements:unlocked', {
          achievements: requesterAchievements,
        });
      }

      if (addresseeAchievements.length > 0) {
        io.to(`user:${friendship.addressee_user_id}`).emit('achievements:unlocked', {
          achievements: addresseeAchievements,
        });
      }

      response.json({ friendship });
    } catch (error) {
      next(error);
    }
  },

  async rejectRequest(request: Request, response: Response, next: NextFunction) {
    try {
      const friendshipId = parseIdOrThrow(
        request.params.friendshipId,
        'friendship id',
      );

      const { friendship } = await friendshipsService.respondToRequest(
        friendshipId,
        request.userId,
        'rejected',
      );

      const io = getIo();

      io.to(`user:${friendship.requester_user_id}`)
        .emit('friendship:request_rejected', { friendshipId: friendship.id });

      io.to(`user:${friendship.addressee_user_id}`)
        .emit('friendship:request_rejected', { friendshipId: friendship.id });

      response.json({ friendship });
    } catch (error) {
      next(error);
    }
  },

  async getFriends(request: Request, response: Response, next: NextFunction) {
    try {
      const friends = await friendshipsService.getFriends(request.userId);
      response.json(friends);
    } catch (error) {
      next(error);
    }
  },

  async getOutgoingRequests(
    request: Request,
    response: Response,
    next: NextFunction,
  ) {
    try {
      const requests = await friendshipsService.getOutgoingRequests(request.userId);
      response.json(requests);
    } catch (error) {
      next(error);
    }
  },

  async removeFriend(request: Request, response: Response, next: NextFunction) {
    try {
      const friendUserId = parseIdOrThrow(
        request.params.friendUserId,
        'friend user id',
      );

      await friendshipsService.removeFriend(request.userId, friendUserId);

      const io = getIo();

      const cancelledCount = await challengesService.cancelDuelsBetweenUsers(
        request.userId,
        friendUserId,
      );

      if (cancelledCount > 0) {
        io.to(`user:${request.userId}`).emit('challenge:cancelled');
        io.to(`user:${friendUserId}`).emit('challenge:cancelled');
      }

      const [currentUserFriends, friendFriends, remover] = await Promise.all([
        friendshipsService.getFriends(request.userId),
        friendshipsService.getFriends(friendUserId),
        usersRepository.findById(request.userId),
      ]);

      io.to(`user:${request.userId}`).emit('friendship:updated', {
        friends: currentUserFriends,
      });

      io.to(`user:${friendUserId}`).emit('friendship:updated', {
        friends: friendFriends,
      });

      io.to(`user:${friendUserId}`).emit('friendship:removed', {
        removedBy: {
          id: remover!.id,
          nickname: remover!.nickname,
          name: remover!.name,
        },
      });

      response.status(204).send();
    } catch (error) {
      next(error);
    }
  },
};