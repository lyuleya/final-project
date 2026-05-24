import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from '../errors/http-errors.js';
import { profileStatsRepository } from '../repositories/profile-stats.repository.js';
import { usersRepository } from '../repositories/users.repository.js';
import type {
  CurrentUserStats,
  UpdateCurrentUserDto,
} from '../types/user-profile.types.js';
import { comparePassword, hashPassword } from '../utils/auth-password.js';
import {
  normalizeName,
  normalizeNickname,
  normalizeEmail,
  normalizePassword,
  validateNameOrThrow,
  validateNicknameOrThrow,
  validateEmailOrThrow,
  validatePasswordOrThrow,
  validatePreferredLanguageOrThrow,
} from '../utils/auth-validation.js';

export const usersService = {
  async updateCurrentUser(userId: number, data: UpdateCurrentUserDto) {
    const name = normalizeName(data.name);
    const nickname = normalizeNickname(data.nickname);
    const preferredLanguage = data.preferred_language;

    validateNameOrThrow(name);
    validateNicknameOrThrow(nickname);
    validatePreferredLanguageOrThrow(preferredLanguage);

    const existingUser = await usersRepository.findAuthById(userId);

    if (!existingUser) {
      throw new NotFoundError('User not found');
    }

    const existingNicknameUser = await usersRepository.findByNickname(nickname);

    if (existingNicknameUser && existingNicknameUser.id !== userId) {
      throw new ConflictError('User with this nickname already exists');
    }

    const updateData: Partial<{
      email: string;
      nickname: string;
      name: string;
      preferred_language: string;
      password_hash: string;
    }> = {
      name: name,
      nickname,
      preferred_language: preferredLanguage,
    };

    const wantsToChangeEmail =
      typeof data.email === 'string' &&
      normalizeEmail(data.email) !== existingUser.email;

    const wantsToChangePassword =
      typeof data.new_password === 'string' &&
      normalizePassword(data.new_password).length > 0;

    const currentPassword =
      typeof data.current_password === 'string'
        ? normalizePassword(data.current_password)
        : '';

    if (!currentPassword) {
      throw new UnauthorizedError('Current password is required');
    }

    const isCurrentPasswordValid = await comparePassword(
      currentPassword,
      existingUser.password_hash,
    );

    if (!isCurrentPasswordValid) {
      throw new UnauthorizedError('Current password is incorrect');
    }

    if (wantsToChangeEmail) {
      const normalizedEmail = normalizeEmail(data.email as string);

      validateEmailOrThrow(normalizedEmail);

      const existingEmailUser = await usersRepository.findByEmail(normalizedEmail);

      if (existingEmailUser && existingEmailUser.id !== userId) {
        throw new ConflictError('User with this email already exists');
      }

      updateData.email = normalizedEmail;
    }

    if (wantsToChangePassword) {
      const newPassword = normalizePassword(data.new_password as string);

      validatePasswordOrThrow(newPassword);

      updateData.password_hash = await hashPassword(newPassword);
    }

    return usersRepository.updateById(userId, updateData);
  },

  async getCurrentUserStats(userId: number): Promise<CurrentUserStats> {
    const user = await usersRepository.findById(userId);

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return profileStatsRepository.getCurrentUserStats(userId);
  },
};