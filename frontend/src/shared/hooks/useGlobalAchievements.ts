import { useEffect } from 'react';
import { getSocket } from '../../features/chat/socket/socket';
import { useAchievementQueue } from '../../features/profile/hooks/useAchievementQueue';
import type { AchievementDto } from '../../features/profile/types/achievements.types';

export function useGlobalAchievements() {
  const { current, enqueue, dismiss } = useAchievementQueue();

  useEffect(() => {
    const socket = getSocket();

    function handleUnlocked({ achievements }: { achievements: AchievementDto[] }) {
      enqueue(achievements);
    }

    socket.on('achievements:unlocked', handleUnlocked);

    return () => {
      socket.off('achievements:unlocked', handleUnlocked);
    };
  }, [enqueue]);

  return { currentAchievement: current, dismissAchievement: dismiss };
}