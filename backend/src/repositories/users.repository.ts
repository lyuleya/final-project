import { db } from '../config/db.js';

const USERS_TABLE = 'users';

export const usersRepository = {
  findByEmail(email: string) {
    return db(USERS_TABLE).where({ email }).first();
  },

  findByNickname(nickname: string) {
    return db(USERS_TABLE).where({ nickname }).first();
  },

  findById(id: number) {
    return db(USERS_TABLE)
      .select(
        'id',
        'email',
        'nickname',
        'name',
        'preferred_language',
        'created_at',
        'updated_at',
      )
      .where({ id })
      .first();
  },

  findAuthById(id: number) {
    return db(USERS_TABLE)
      .select(
        'id',
        'email',
        'nickname',
        'name',
        'preferred_language',
        'password_hash',
        'created_at',
        'updated_at',
      )
      .where({ id })
      .first();
  },

  findByIds(ids: number[]) {
    return db(USERS_TABLE)
      .select(
        'id',
        'email',
        'nickname',
        'name',
        'preferred_language',
        'created_at',
        'updated_at',
      )
      .whereIn('id', ids);
  },

  searchUsers(query: string, currentUserId: number) {
    return db(USERS_TABLE)
      .select(
        'users.id',
        'users.email',
        'users.nickname',
        'users.name',
        'users.preferred_language',
        'users.created_at',
        'users.updated_at',

        db.raw(`
  CASE
    WHEN f.status = 'accepted' THEN 'accepted'
    WHEN f.status = 'pending' AND f.requester_user_id = ? THEN 'pending_outgoing'
    WHEN f.status = 'pending' AND f.addressee_user_id = ? THEN 'pending_incoming'
    WHEN f.status = 'rejected' THEN 'rejected'
    ELSE 'none'
  END as friendship_status
`, [currentUserId, currentUserId]),
      )
      .leftJoin('friendships as f', function () {
        this.on(function () {
          this.on('f.requester_user_id', '=', 'users.id')
            .andOn('f.addressee_user_id', '=', db.raw('?', [currentUserId]));
        }).orOn(function () {
          this.on('f.addressee_user_id', '=', 'users.id')
            .andOn('f.requester_user_id', '=', db.raw('?', [currentUserId]));
        });
      })
      .where(function () {
        void this.whereILike('users.nickname', `%${query}%`)
          .orWhereILike('users.name', `%${query}%`);
      })
      .andWhereNot('users.id', currentUserId)
      .orderBy('users.nickname', 'asc')
      .limit(20);
  },

  async create(userData: {
    email: string;
    nickname: string;
    password_hash: string;
    name: string;
    preferred_language: string;
  }) {
    const [createdUser] = await db(USERS_TABLE)
      .insert(userData)
      .returning([
        'id',
        'email',
        'nickname',
        'name',
        'preferred_language',
        'created_at',
        'updated_at',
      ]);

    return createdUser;
  },

  async updateById(
    id: number,
    userData: Partial<{
      email: string;
      nickname: string;
      name: string;
      preferred_language: string;
      password_hash: string;
    }>,
  ) {
    const [updatedUser] = await db(USERS_TABLE)
      .where({ id })
      .update({
        ...userData,
        updated_at: db.fn.now(),
      })
      .returning([
        'id',
        'email',
        'nickname',
        'name',
        'preferred_language',
        'created_at',
        'updated_at',
      ]);

    return updatedUser;
  },
};