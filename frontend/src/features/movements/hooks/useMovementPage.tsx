import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../auth/hooks/useAuth';
import { getMovementsByDanceId } from '../../dances/api/dances.api';
import { getDanceProgress, markMovementCompleted } from '../../progress/api/progress.api';
import { useAchievementQueue } from '../../profile/hooks/useAchievementQueue';
import { useI18n } from '../../../shared/i18n/useI18n';
import { parseId } from '../../../shared/utils/parse-id.utils';
import type { Movement } from '../../dances/types/dance.types';
import type { UserMovementProgress } from '../../progress/types/progress.types';
import type { AchievementDto } from '../../profile/types/achievements.types';

type ModelGender = 'female' | 'male';

function createCompletedProgress(movementId: number): UserMovementProgress {
  const currentDate = new Date().toISOString();

  return {
    id: Date.now(),
    user_id: 0,
    movement_id: movementId,
    is_completed: true,
    completed_at: currentDate,
    created_at: currentDate,
    updated_at: currentDate,
  };
}

const ANIMATED_MOVEMENT_IDS = new Set<number>([
  94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 110, 112
]);

export function useMovementPage() {
  const { danceId: rawDanceId, movementId: rawMovementId } = useParams<{
    danceId: string;
    movementId: string;
  }>();

  const navigate = useNavigate();
  const { t } = useI18n();
  const { isAuthorized } = useAuth();
  const { current, enqueue, dismiss } = useAchievementQueue();

  const danceId = parseId(rawDanceId);
  const movementId = parseId(rawMovementId);

  const [movements, setMovements] = useState<Movement[]>([]);
  const [progress, setProgress] = useState<UserMovementProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [modelGender, setModelGender] = useState<ModelGender>('female');

  useEffect(() => {
    if (!danceId || !movementId) {
      navigate('/', { replace: true });
      return;
    }

    async function loadMovementPageData() {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const movementsData = await getMovementsByDanceId(danceId!);

        setMovements(movementsData);

        if (isAuthorized) {
          const progressData = await getDanceProgress(danceId!);

          setProgress(progressData);
        }
      } catch {
        setErrorMessage(t('error'));
      } finally {
        setIsLoading(false);
      }
    }

    void loadMovementPageData();
  }, [danceId, movementId, isAuthorized, navigate, t]);

  const currentMovement = useMemo(() => {
    return movements.find((movement) => movement.id === movementId) ?? null;
  }, [movements, movementId]);

  const currentIndex = useMemo(() => {
    return movements.findIndex((movement) => movement.id === movementId);
  }, [movements, movementId]);

  const previousMovement =
    currentIndex > 0 ? movements[currentIndex - 1] : null;

  const nextMovement =
    currentIndex >= 0 && currentIndex < movements.length - 1
      ? movements[currentIndex + 1]
      : null;

  const isCompleted = useMemo(() => {
    return progress.some((progressItem) => {
      return (
        progressItem.movement_id === movementId &&
        progressItem.is_completed
      );
    });
  }, [progress, movementId]);

  const fallbackModelUrl = movementId
    ? `/models/${modelGender}/${modelGender === 'female' ? 'girl' : 'boy'}.glb`
    : '';

  const hasAnimatedModel = movementId
    ? ANIMATED_MOVEMENT_IDS.has(movementId)
    : false;

  const modelUrl =
    movementId && hasAnimatedModel
      ? `/models/${modelGender}/${movementId}.glb`
      : fallbackModelUrl;

  const handleComplete = useCallback(async () => {
    if (!movementId) {
      return;
    }

    try {
      const result = await markMovementCompleted(movementId);

      setProgress((previousProgress) => {
        const existingProgress = previousProgress.find((progressItem) => {
          return progressItem.movement_id === movementId;
        });

        if (existingProgress) {
          return previousProgress.map((progressItem) => {
            return progressItem.movement_id === movementId
              ? { ...progressItem, is_completed: true }
              : progressItem;
          });
        }

        return [
          ...previousProgress,
          createCompletedProgress(movementId),
        ];
      });

      if (result.newAchievements.length > 0) {
        enqueue(result.newAchievements as AchievementDto[]);
      }
    } catch {
      setErrorMessage(t('error'));
    }
  }, [movementId, enqueue, t]);

  return {
    danceId,
    movementId,
    currentMovement,
    previousMovement,
    nextMovement,
    isAuthorized,
    isCompleted,
    isLoading,
    errorMessage,
    modelGender,
    modelUrl,
    fallbackModelUrl,
    hasAnimatedModel,
    currentAchievement: current,
    setModelGender,
    handleComplete,
    dismissAchievement: dismiss,
  };
}