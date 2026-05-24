import { db } from '../config/db.js';

const PASSWORD_RESET_TOKENS_TABLE = 'password_reset_tokens';

export const passwordResetTokensRepository = {
  async create(userId: number, tokenHash: string, expiresAt: Date) {
    const [token] = await db(PASSWORD_RESET_TOKENS_TABLE)
      .insert({
        user_id: userId,
        token_hash: tokenHash,
        expires_at: expiresAt,
      })
      .returning('*');

    return token;
  },

  findValidByTokenHash(tokenHash: string) {
    return db(PASSWORD_RESET_TOKENS_TABLE)
      .where({ token_hash: tokenHash })
      .whereNull('used_at')
      .andWhere('expires_at', '>', db.fn.now())
      .first();
  },

  async markAsUsed(id: number) {
    await db(PASSWORD_RESET_TOKENS_TABLE)
      .where({ id })
      .update({
        used_at: db.fn.now(),
      });
  },

  async markUserTokensAsUsed(userId: number) {
    await db(PASSWORD_RESET_TOKENS_TABLE)
      .where({ user_id: userId })
      .whereNull('used_at')
      .update({
        used_at: db.fn.now(),
      });
  },
};