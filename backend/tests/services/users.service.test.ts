import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConflictError, NotFoundError, UnauthorizedError } from '../../src/errors/http-errors.js';
import { usersService } from '../../src/services/users.service.js';

const mocks = vi.hoisted(() => ({
  usersRepository: {
    findAuthById: vi.fn(),
    findByNickname: vi.fn(),
    findByEmail: vi.fn(),
    findById: vi.fn(),
    updateById: vi.fn(),
  },
  profileStatsRepository: {
    getCurrentUserStats: vi.fn(),
  },
  comparePassword: vi.fn(),
  hashPassword: vi.fn(),
}));

vi.mock('../../src/repositories/users.repository.js', () => ({
  usersRepository: mocks.usersRepository,
}));

vi.mock('../../src/repositories/profile-stats.repository.js', () => ({
  profileStatsRepository: mocks.profileStatsRepository,
}));

vi.mock('../../src/utils/auth-password.js', () => ({
  comparePassword: mocks.comparePassword,
  hashPassword: mocks.hashPassword,
}));

describe('usersService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.usersRepository.findAuthById.mockResolvedValue({
      id: 1,
      email: 'old@example.com',
      nickname: 'oldnick',
      password_hash: 'stored-hash',
    });
    mocks.usersRepository.findByNickname.mockResolvedValue(null);
    mocks.usersRepository.findByEmail.mockResolvedValue(null);
    mocks.usersRepository.updateById.mockResolvedValue({ id: 1, name: 'Людмила' });
    mocks.comparePassword.mockResolvedValue(true);
    mocks.hashPassword.mockResolvedValue('new-hash');
  });

  it('updates profile fields when current password is valid', async () => {
    await usersService.updateCurrentUser(1, {
      name: ' Людмила ',
      nickname: ' LIUDMYLA ',
      preferred_language: 'uk',
      current_password: ' currentPassword ',
    });

    expect(mocks.comparePassword).toHaveBeenCalledWith('currentPassword', 'stored-hash');
    expect(mocks.usersRepository.updateById).toHaveBeenCalledWith(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'uk',
    });
  });

  it('updates changed email and new password after validation', async () => {
    await usersService.updateCurrentUser(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'en',
      email: ' NEW@EXAMPLE.COM ',
      current_password: 'currentPassword',
      new_password: ' newPassword123 ',
    });

    expect(mocks.usersRepository.findByEmail).toHaveBeenCalledWith('new@example.com');
    expect(mocks.hashPassword).toHaveBeenCalledWith('newPassword123');
    expect(mocks.usersRepository.updateById).toHaveBeenCalledWith(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'en',
      email: 'new@example.com',
      password_hash: 'new-hash',
    });
  });

  it('throws NotFoundError when the current user does not exist', async () => {
    mocks.usersRepository.findAuthById.mockResolvedValueOnce(null);

    await expect(usersService.updateCurrentUser(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'uk',
      current_password: 'currentPassword',
    })).rejects.toThrow(NotFoundError);
  });

  it('throws ConflictError for another user with the same nickname or email', async () => {
    mocks.usersRepository.findByNickname.mockResolvedValueOnce({ id: 2 });

    await expect(usersService.updateCurrentUser(1, {
      name: 'Людмила',
      nickname: 'taken',
      preferred_language: 'uk',
      current_password: 'currentPassword',
    })).rejects.toThrow(ConflictError);

    mocks.usersRepository.findByNickname.mockResolvedValueOnce(null);
    mocks.usersRepository.findByEmail.mockResolvedValueOnce({ id: 2 });

    await expect(usersService.updateCurrentUser(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'uk',
      email: 'taken@example.com',
      current_password: 'currentPassword',
    })).rejects.toThrow(ConflictError);
  });

  it('throws UnauthorizedError when current password is missing or invalid', async () => {
    await expect(usersService.updateCurrentUser(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'uk',
    })).rejects.toThrow(UnauthorizedError);

    mocks.comparePassword.mockResolvedValueOnce(false);

    await expect(usersService.updateCurrentUser(1, {
      name: 'Людмила',
      nickname: 'liudmyla',
      preferred_language: 'uk',
      current_password: 'wrongPassword',
    })).rejects.toThrow(UnauthorizedError);
  });

  it('returns profile stats for an existing user', async () => {
    const stats = { completed_movements_count: 5, completed_dances_count: 1, friends_count: 3 };
    mocks.usersRepository.findById.mockResolvedValueOnce({ id: 1 });
    mocks.profileStatsRepository.getCurrentUserStats.mockResolvedValueOnce(stats);

    await expect(usersService.getCurrentUserStats(1)).resolves.toBe(stats);
  });

  it('throws NotFoundError when stats are requested for a missing user', async () => {
    mocks.usersRepository.findById.mockResolvedValueOnce(null);

    await expect(usersService.getCurrentUserStats(999)).rejects.toThrow(NotFoundError);
  });
});
