import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BadRequestError, ConflictError, NotFoundError } from '../../src/errors/http-errors.js';
import { friendshipsService } from '../../src/services/friendships.service.js';

const mocks = vi.hoisted(() => ({
  friendshipsRepository: {
    findByUsers: vi.fn(),
    findReverseByUsers: vi.fn(),
    create: vi.fn(),
    deleteById: vi.fn(),
    findById: vi.fn(),
    updateStatus: vi.fn(),
    findAcceptedFriendships: vi.fn(),
    findIncomingRequests: vi.fn(),
    findOutgoingRequests: vi.fn(),
    findAnyRelationBetweenUsers: vi.fn(),
  },
  usersRepository: {
    findById: vi.fn(),
    searchUsers: vi.fn(),
    findByIds: vi.fn(),
  },
  achievementsService: {
    checkSocialAchievements: vi.fn(),
  },
  achievementsRepository: {
    findByKeys: vi.fn(),
  },
  challengesRepository: {
    cancelPendingDuelsBetweenUsers: vi.fn(),
    cancelActiveDuelsBetweenUsers: vi.fn(),
  },
}));

vi.mock('../../src/repositories/friendships.repository.js', () => ({
  friendshipsRepository: mocks.friendshipsRepository,
}));

vi.mock('../../src/repositories/users.repository.js', () => ({
  usersRepository: mocks.usersRepository,
}));

vi.mock('../../src/services/achievements.service.js', () => ({
  achievementsService: mocks.achievementsService,
}));

vi.mock('../../src/repositories/achievements.repository.js', () => ({
  achievementsRepository: mocks.achievementsRepository,
}));

vi.mock('../../src/repositories/challenges.repository.js', () => ({
  challengesRepository: mocks.challengesRepository,
}));

describe('friendshipsService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.usersRepository.findById.mockResolvedValue({ id: 2, name: 'Людмила' });
    mocks.friendshipsRepository.findByUsers.mockResolvedValue(null);
    mocks.friendshipsRepository.findReverseByUsers.mockResolvedValue(null);
    mocks.friendshipsRepository.create.mockResolvedValue({ id: 1, requester_user_id: 1, addressee_user_id: 2, status: 'pending' });
  });

  it('creates a new friend request', async () => {
    await expect(friendshipsService.sendRequest(1, 2)).resolves.toEqual({ id: 1, requester_user_id: 1, addressee_user_id: 2, status: 'pending' });

    expect(mocks.usersRepository.findById).toHaveBeenCalledWith(2);
    expect(mocks.friendshipsRepository.create).toHaveBeenCalledWith(1, 2);
  });

  it('rejects self requests and requests to missing users', async () => {
    await expect(friendshipsService.sendRequest(1, 1)).rejects.toThrow(BadRequestError);

    mocks.usersRepository.findById.mockResolvedValueOnce(null);
    await expect(friendshipsService.sendRequest(1, 99)).rejects.toThrow(NotFoundError);
  });

  it.each([
    [{ id: 10, status: 'accepted', requester_user_id: 1 }, 'User is already your friend'],
    [{ id: 11, status: 'pending', requester_user_id: 1 }, 'Friend request already exists'],
    [{ id: 12, status: 'pending', requester_user_id: 2 }, 'Incoming friend request already exists'],
  ])('throws conflict for existing relation %#', async (relation, message) => {
    mocks.friendshipsRepository.findByUsers.mockResolvedValueOnce(relation);

    await expect(friendshipsService.sendRequest(1, 2)).rejects.toThrow(message);
  });

  it('deletes rejected relation and creates a new request', async () => {
    mocks.friendshipsRepository.findByUsers.mockResolvedValueOnce({ id: 13, status: 'rejected', requester_user_id: 1 });

    await friendshipsService.sendRequest(1, 2);

    expect(mocks.friendshipsRepository.deleteById).toHaveBeenCalledWith(13);
    expect(mocks.friendshipsRepository.create).toHaveBeenCalledWith(1, 2);
  });

  it('searches users only when the query is not blank', async () => {
    mocks.usersRepository.searchUsers.mockResolvedValue([{ id: 2, name: 'Людмила' }]);

    await expect(friendshipsService.searchUsers(1, '   ')).resolves.toEqual([]);
    await expect(friendshipsService.searchUsers(1, ' lumi ')).resolves.toEqual([{ id: 2, name: 'Людмила' }]);
    expect(mocks.usersRepository.searchUsers).toHaveBeenCalledWith('lumi', 1);
  });

  it('responds to a pending request and returns achievements on acceptance', async () => {
    const friendship = { id: 1, requester_user_id: 10, addressee_user_id: 20, status: 'pending' };
    const updated = { ...friendship, status: 'accepted' };
    mocks.friendshipsRepository.findById.mockResolvedValue(friendship);
    mocks.friendshipsRepository.updateStatus.mockResolvedValue(updated);
    mocks.achievementsService.checkSocialAchievements
      .mockResolvedValueOnce(['first_friend'])
      .mockResolvedValueOnce(['friends_5']);
    mocks.achievementsRepository.findByKeys
      .mockResolvedValueOnce([{ key: 'first_friend' }])
      .mockResolvedValueOnce([{ key: 'friends_5' }])
      .mockResolvedValueOnce([{ key: 'first_friend' }, { key: 'friends_5' }]);

    await expect(friendshipsService.respondToRequest(1, 20, 'accepted')).resolves.toEqual({
      friendship: updated,
      requesterAchievements: [{ key: 'first_friend' }],
      addresseeAchievements: [{ key: 'friends_5' }],
      newAchievements: [{ key: 'first_friend' }, { key: 'friends_5' }],
    });
  });

  it('responds to rejected requests without checking achievements', async () => {
    const friendship = { id: 1, requester_user_id: 10, addressee_user_id: 20, status: 'pending' };
    mocks.friendshipsRepository.findById.mockResolvedValue(friendship);
    mocks.friendshipsRepository.updateStatus.mockResolvedValue({ ...friendship, status: 'rejected' });

    const result = await friendshipsService.respondToRequest(1, 20, 'rejected');

    expect(result.newAchievements).toEqual([]);
    expect(mocks.achievementsService.checkSocialAchievements).not.toHaveBeenCalled();
  });

  it('validates request ownership and pending status before responding', async () => {
    mocks.friendshipsRepository.findById.mockResolvedValueOnce(null);
    await expect(friendshipsService.respondToRequest(1, 20, 'accepted')).rejects.toThrow(NotFoundError);

    mocks.friendshipsRepository.findById.mockResolvedValueOnce({ id: 1, addressee_user_id: 30, status: 'pending' });
    await expect(friendshipsService.respondToRequest(1, 20, 'accepted')).rejects.toThrow(BadRequestError);

    mocks.friendshipsRepository.findById.mockResolvedValueOnce({ id: 1, addressee_user_id: 20, status: 'accepted' });
    await expect(friendshipsService.respondToRequest(1, 20, 'accepted')).rejects.toThrow(ConflictError);
  });

  it('returns friend users from accepted friendships', async () => {
    mocks.friendshipsRepository.findAcceptedFriendships.mockResolvedValue([
      { requester_user_id: 1, addressee_user_id: 2 },
      { requester_user_id: 3, addressee_user_id: 1 },
    ]);
    mocks.usersRepository.findByIds.mockResolvedValue([{ id: 2 }, { id: 3 }]);

    await expect(friendshipsService.getFriends(1)).resolves.toEqual([{ id: 2 }, { id: 3 }]);
    expect(mocks.usersRepository.findByIds).toHaveBeenCalledWith([2, 3]);

    mocks.friendshipsRepository.findAcceptedFriendships.mockResolvedValueOnce([]);
    await expect(friendshipsService.getFriends(1)).resolves.toEqual([]);
  });

  it('delegates incoming and outgoing request reads', () => {
    friendshipsService.getIncomingRequests(1);
    friendshipsService.getOutgoingRequests(1);

    expect(mocks.friendshipsRepository.findIncomingRequests).toHaveBeenCalledWith(1);
    expect(mocks.friendshipsRepository.findOutgoingRequests).toHaveBeenCalledWith(1);
  });

  it('removes a friend and cancels pending and active duels', async () => {
    mocks.friendshipsRepository.findAnyRelationBetweenUsers.mockResolvedValue({ id: 50, status: 'accepted' });
    mocks.challengesRepository.cancelPendingDuelsBetweenUsers.mockResolvedValue(2);
    mocks.challengesRepository.cancelActiveDuelsBetweenUsers.mockResolvedValue(1);

    await expect(friendshipsService.removeFriend(1, 2)).resolves.toBe(3);
    expect(mocks.friendshipsRepository.deleteById).toHaveBeenCalledWith(50);
  });

  it('validates remove friend input and relation status', async () => {
    await expect(friendshipsService.removeFriend(1, 1)).rejects.toThrow(BadRequestError);

    mocks.friendshipsRepository.findAnyRelationBetweenUsers.mockResolvedValueOnce(null);
    await expect(friendshipsService.removeFriend(1, 2)).rejects.toThrow(NotFoundError);

    mocks.friendshipsRepository.findAnyRelationBetweenUsers.mockResolvedValueOnce({ id: 1, status: 'pending' });
    await expect(friendshipsService.removeFriend(1, 2)).rejects.toThrow(NotFoundError);
  });
});
