import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { BadRequestError } from '../errors/http-errors.js';
import { passwordResetTokensRepository } from '../repositories/password-reset-tokens.repository.js';
import { usersRepository } from '../repositories/users.repository.js';
import { env } from '../config/env.js';
import { sendPasswordResetEmail } from '../utils/mailer.js';
import { createAccessToken } from '../utils/auth-token.js';

const PASSWORD_RESET_TOKEN_EXPIRES_IN_MINUTES = 30;

function createTokenHash(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function createExpirationDate() {
  const expiresAt = new Date();

  expiresAt.setMinutes(
    expiresAt.getMinutes() + PASSWORD_RESET_TOKEN_EXPIRES_IN_MINUTES,
  );

  return expiresAt;
}

export const passwordResetService = {
  async requestPasswordReset(email: string) {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      throw new BadRequestError('Email is required');
    }

    const user = await usersRepository.findByEmail(normalizedEmail);

    if (!user) {
      return { success: true };
    }

    await passwordResetTokensRepository.markUserTokensAsUsed(user.id);

    const token = crypto.randomBytes(32).toString('hex');
    const tokenHash = createTokenHash(token);
    const expiresAt = createExpirationDate();

    await passwordResetTokensRepository.create(user.id, tokenHash, expiresAt);

    const resetLink = `${env.clientUrl}/reset-password?token=${token}`;

    await sendPasswordResetEmail(normalizedEmail, resetLink);

    return { success: true };
  },

  async resetPassword(token: string, newPassword: string) {
    if (!token.trim()) {
      throw new BadRequestError('Reset token is required');
    }

    const trimmedPassword = newPassword.trim();

    if (trimmedPassword.length < 8) {
      throw new BadRequestError('Password must be at least 8 characters long');
    }

    const tokenHash = createTokenHash(token);
    const resetToken = await passwordResetTokensRepository.findValidByTokenHash(tokenHash);

    if (!resetToken) {
      throw new BadRequestError('Reset token is invalid or expired');
    }

    const user = await usersRepository.findAuthById(resetToken.user_id);

    if (!user) {
      throw new BadRequestError('User not found');
    }

    const isSamePassword = await bcrypt.compare(trimmedPassword, user.password_hash);

    if (isSamePassword) {
      throw new BadRequestError('New password must be different from current password');
    }

    const passwordHash = await bcrypt.hash(trimmedPassword, 10);

    await usersRepository.updateById(resetToken.user_id, { password_hash: passwordHash });

    await passwordResetTokensRepository.markAsUsed(resetToken.id);

    const accessToken = createAccessToken(user.id);
    const { password_hash, ...publicUser } = user;

    return { success: true, token: accessToken, user: publicUser };
  },
};