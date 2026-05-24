import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConflictError, NotFoundError, UnauthorizedError } from '../../src/errors/http-errors.js';
import { authService } from '../../src/services/auth.service.js';

const mocks = vi.hoisted(() => ({
  usersRepository: {
    findByEmail: vi.fn(),
    findByNickname: vi.fn(),
    create: vi.fn(),
    findById: vi.fn(),
  },
  hashPassword: vi.fn(),
  comparePassword: vi.fn(),
  createAccessToken: vi.fn(),
}));

vi.mock('../../src/repositories/users.repository.js', () => ({
  usersRepository: mocks.usersRepository,
}));

vi.mock('../../src/utils/auth-password.js', () => ({
  hashPassword: mocks.hashPassword,
  comparePassword: mocks.comparePassword,
}));

vi.mock('../../src/utils/auth-token.js', () => ({
  createAccessToken: mocks.createAccessToken,
}));

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.hashPassword.mockResolvedValue('hashed-password');
    mocks.comparePassword.mockResolvedValue(true);
    mocks.createAccessToken.mockReturnValue('access-token');
  });

  it('registers a normalized user and returns an access token', async () => {
    const createdUser = { id: 7, email: 'liudmyla@example.com', nickname: 'liudmyla', name: 'Людмила', preferred_language: 'uk' };
    mocks.usersRepository.findByEmail.mockResolvedValue(null);
    mocks.usersRepository.findByNickname.mockResolvedValue(null);
    mocks.usersRepository.create.mockResolvedValue(createdUser);

    const result = await authService.register({
      email: '  LIUDMYLA@EXAMPLE.COM ',
      password: ' password123 ',
      nickname: ' LIUDMYLA ',
      name: ' Людмила ',
      preferred_language: 'uk',
    });

    expect(mocks.usersRepository.create).toHaveBeenCalledWith({
      email: 'liudmyla@example.com',
      nickname: 'liudmyla',
      password_hash: 'hashed-password',
      name: 'Людмила',
      preferred_language: 'uk',
    });
    expect(mocks.createAccessToken).toHaveBeenCalledWith(7);
    expect(result).toEqual({ user: createdUser, token: 'access-token' });
  });

  it('uses Ukrainian as the default preferred language during registration', async () => {
    mocks.usersRepository.findByEmail.mockResolvedValue(null);
    mocks.usersRepository.findByNickname.mockResolvedValue(null);
    mocks.usersRepository.create.mockResolvedValue({ id: 1 });

    await authService.register({
      email: 'liudmyla@example.com',
      password: 'password123',
      nickname: 'liudmyla',
      name: 'Людмила',
    });

    expect(mocks.usersRepository.create).toHaveBeenCalledWith(expect.objectContaining({ preferred_language: 'uk' }));
  });

  it('throws ConflictError when email or nickname already exists', async () => {
    mocks.usersRepository.findByEmail.mockResolvedValueOnce({ id: 1 });
    mocks.usersRepository.findByNickname.mockResolvedValueOnce(null);

    await expect(authService.register({ email: 'taken@example.com', password: 'password123', nickname: 'free', name: 'Людмила' })).rejects.toThrow(ConflictError);

    mocks.usersRepository.findByEmail.mockResolvedValueOnce(null);
    mocks.usersRepository.findByNickname.mockResolvedValueOnce({ id: 2 });

    await expect(authService.register({ email: 'free@example.com', password: 'password123', nickname: 'taken', name: 'Людмила' })).rejects.toThrow(ConflictError);
  });

  it('logs in a user and removes the password hash from the response', async () => {
    mocks.usersRepository.findByEmail.mockResolvedValue({
      id: 5,
      email: 'liudmyla@example.com',
      nickname: 'liudmyla',
      name: 'Людмила',
      preferred_language: 'uk',
      password_hash: 'stored-hash',
    });

    const result = await authService.login({ email: ' LIUDMYLA@example.com ', password: ' password123 ' });

    expect(mocks.comparePassword).toHaveBeenCalledWith('password123', 'stored-hash');
    expect(result).toEqual({
      user: { id: 5, email: 'liudmyla@example.com', nickname: 'liudmyla', name: 'Людмила', preferred_language: 'uk' },
      token: 'access-token',
    });
  });

  it('throws UnauthorizedError for missing user or invalid password during login', async () => {
    mocks.usersRepository.findByEmail.mockResolvedValueOnce(null);

    await expect(authService.login({ email: 'missing@example.com', password: 'password123' })).rejects.toThrow(UnauthorizedError);

    mocks.usersRepository.findByEmail.mockResolvedValueOnce({ id: 1, password_hash: 'stored-hash' });
    mocks.comparePassword.mockResolvedValueOnce(false);

    await expect(authService.login({ email: 'liudmyla@example.com', password: 'password123' })).rejects.toThrow(UnauthorizedError);
  });

  it('returns current user or throws NotFoundError', async () => {
    const user = { id: 1, name: 'Людмила' };
    mocks.usersRepository.findById.mockResolvedValueOnce(user);
    await expect(authService.getCurrentUser(1)).resolves.toBe(user);

    mocks.usersRepository.findById.mockResolvedValueOnce(null);
    await expect(authService.getCurrentUser(999)).rejects.toThrow(NotFoundError);
  });
});
