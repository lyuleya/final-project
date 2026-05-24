import { db } from '../config/db.js';
import type { CurrentUserStats } from '../types/user-profile.types.js';

const MOVEMENT_PROGRESS_TABLE = 'user_movement_progress';
const MOVEMENTS_TABLE = 'movements';
const FRIENDSHIPS_TABLE = 'friendships';

export const profileStatsRepository = {
  async getCurrentUserStats(userId: number): Promise<CurrentUserStats> {
    const completedMovementsRow = await db(MOVEMENT_PROGRESS_TABLE)
      .count<{ count: string }>('* as count')
      .where({
        user_id: userId,
        is_completed: true,
      })
      .first();

    const completedDancesRows = await db(MOVEMENTS_TABLE)
      .leftJoin(
        `${MOVEMENT_PROGRESS_TABLE} as progress`,
        function joinCompletedProgress() {
          this.on('progress.movement_id', '=', `${MOVEMENTS_TABLE}.id`)
            .andOnVal('progress.user_id', '=', userId)
            .andOnVal('progress.is_completed', '=', true);
        },
      )
      .select(`${MOVEMENTS_TABLE}.dance_id`)
      .groupBy(`${MOVEMENTS_TABLE}.dance_id`)
      .havingRaw(`COUNT(${MOVEMENTS_TABLE}.id) = COUNT(progress.id)`);

    const friendsCountRow = await db(FRIENDSHIPS_TABLE)
      .count<{ count: string }>('* as count')
      .where((builder) => {
        builder
          .where({ requester_user_id: userId, status: 'accepted' })
          .orWhere({ addressee_user_id: userId, status: 'accepted' });
      })
      .first();

    return {
      completed_movements_count: Number(completedMovementsRow?.count || 0),
      completed_dances_count: completedDancesRows.length,
      friends_count: Number(friendsCountRow?.count || 0),
    };
  },
};