import { useState, useCallback } from 'react';
import type { AchievementDto } from '../types/achievements.types';

export function useAchievementQueue() {
  const [queue, setQueue] = useState<AchievementDto[]>([]);

  const current = queue[0] ?? null;

  const enqueue = useCallback((achievements: AchievementDto[]) => {
    if (achievements.length === 0) return;
    setQueue((prev) => [...prev, ...achievements]);
  }, []);

  const dismiss = useCallback(() => {
    setQueue((prev) => prev.slice(1));
  }, []);

  return { current, enqueue, dismiss };
}