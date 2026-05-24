import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from '../errors/http-errors.js';
import { usersRepository } from '../repositories/users.repository.js';
import type { AuthResult, LoginUserDto, RegisterUserDto, SupportedLanguage } from '../types/auth.types.js';
import { comparePassword, hashPassword } from '../utils/auth-password.js';
import { createAccessToken } from '../utils/auth-token.js';
import {
  normalizeName,
  normalizeEmail,
  normalizeNickname,
  normalizePassword,
  validateNameOrThrow,
  validateEmailOrThrow,
  validateNicknameOrThrow,
  validatePasswordOrThrow,
  validatePreferredLanguageOrThrow,
} from '../utils/auth-validation.js';

export const authService = {
  async register(data: RegisterUserDto): Promise<AuthResult> {
    const email = normalizeEmail(data.email);
    const password = normalizePassword(data.password);
    const nickname = normalizeNickname(data.nickname);
    const name = normalizeName(data.name);
    const preferredLanguage: SupportedLanguage = data.preferred_language || 'uk';

    validateEmailOrThrow(email);
    validatePasswordOrThrow(password);
    validateNameOrThrow(name);
    validateNicknameOrThrow(nickname);
    validatePreferredLanguageOrThrow(preferredLanguage);

    const [existingUser, existingNickname] = await Promise.all([
      usersRepository.findByEmail(email),
      usersRepository.findByNickname(nickname),
    ]);

    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    if (existingNickname) {
      throw new ConflictError('User with this nickname already exists');
    }

    const passwordHash = await hashPassword(password);

    const user = await usersRepository.create({
      email,
      nickname,
      password_hash: passwordHash,
      name,
      preferred_language: preferredLanguage,
    });

    const token = createAccessToken(user.id);

    return { user, token };
  },

  async login(data: LoginUserDto): Promise<AuthResult> {
    const email = normalizeEmail(data.email);
    const password = normalizePassword(data.password);

    validateEmailOrThrow(email);
    validatePasswordOrThrow(password);

    const user = await usersRepository.findByEmail(email);

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await comparePassword(password, user.password_hash);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const { password_hash: _, ...publicUser } = user;
    const token = createAccessToken(user.id);

    return { user: publicUser, token };
  },

  async getCurrentUser(userId: number) {
    const user = await usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  },
};