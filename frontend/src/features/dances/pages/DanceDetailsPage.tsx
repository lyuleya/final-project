import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { getDanceById, getMovementsByDanceId } from '../api/dances.api';
import { getDanceProgress } from '../../progress/api/progress.api';
import { useAuth } from '../../auth/hooks/useAuth';
import { DanceHero } from '../components/dance-details/DanceHero';
import { DanceStats } from '../components/dance-details/DanceStats';
import { MovementFilters } from '../components/dance-details/MovementFilters';
import { MovementGrid, type MovementGridItem } from '../components/dance-details/MovementGrid';
import { CatalogState } from '../components/catalog/CatalogState';
import { useI18n } from '../../../shared/i18n/useI18n';
import type { DanceDetails, Movement } from '../types/dance.types';
import type { UserMovementProgress } from '../../progress/types/progress.types';
import { normalizeDifficulty } from '../utils/dance.utils';
import { localize } from '../../../shared/utils/localize.utils';
import { parseId } from '../../../shared/utils/parse-id.utils';
import { AchievementUnlockModal } from '../../profile/components/achievements/AchievementUnlockModal';
import { useAchievementQueue } from '../../profile/hooks/useAchievementQueue';

export function DanceDetailsPage() {
  const { danceId: rawId } = useParams<{ danceId: string }>();
  const navigate = useNavigate();
  const { t, language } = useI18n();
  const { isAuthorized } = useAuth();

  const danceId = parseId(rawId);

  const [dance, setDance] = useState<DanceDetails | null>(null);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [progress, setProgress] = useState<UserMovementProgress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [status, setStatus] = useState('all');
  const { current, dismiss } = useAchievementQueue();

  useEffect(() => {
    if (!danceId) {
      navigate('/', { replace: true });
      return;
    }

    async function loadData() {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const [danceData, movementsData] = await Promise.all([
          getDanceById(danceId!),
          getMovementsByDanceId(danceId!),
        ]);

        setDance(danceData);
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

    void loadData();
  }, [danceId, isAuthorized, navigate, t]);

  const progressMap = useMemo(() => {
    return new Map(progress.map((p) => [p.movement_id, p.is_completed]));
  }, [progress]);

  const completedCount = useMemo(() => {
    return progress.filter((p) => p.is_completed).length;
  }, [progress]);

  const filteredMovements = useMemo<MovementGridItem[]>(() => {
    return movements
      .filter((m) => {
        const name = localize(m.movement_name_uk, m.movement_name_en, language);

        const matchesSearch = name
          .toLowerCase()
          .includes(search.trim().toLowerCase());

        const matchesDifficulty =
          difficulty === 'all' ||
          normalizeDifficulty(m.difficulty_level_en).includes(difficulty);

        const isCompleted = progressMap.get(m.id) ?? false;
        const matchesStatus =
          status === 'all' ||
          (status === 'completed' && isCompleted) ||
          (status === 'not_started' && !isCompleted);

        return matchesSearch && matchesDifficulty && matchesStatus;
      })
      .map((m) => ({
        id: m.id,
        name: localize(m.movement_name_uk, m.movement_name_en, language),
        difficulty: localize(m.difficulty_level_uk, m.difficulty_level_en, language),
        isCompleted: progressMap.get(m.id) ?? false,
      }));
  }, [movements, language, search, difficulty, status, progressMap]);

  const danceName = dance ? localize(dance.name_uk, dance.name_en, language) : '';

  const danceDescription = dance
    ? localize(dance.description_long_uk, dance.description_long_en, language)
    : '';

  const danceStats = dance
    ? [
      { label: t('difficulty'), value: localize(dance.difficulty_level_uk, dance.difficulty_level_en, language) },
      { label: t('movementsTitle'), value: movements.length },
      ...(isAuthorized ? [{ label: t('completedMoves'), value: `${completedCount}/${movements.length}` }] : []),
    ]
    : [];

  if (isLoading) {
    return <CatalogState message={t('loading')} />;
  }

  if (errorMessage || !dance) {
    return <CatalogState message={errorMessage || t('error')} color="error" />;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <DanceHero
        name={danceName}
        description={danceDescription}
        backLabel={t('backToCatalog')}
        onBack={() => navigate('/')}
      />

      <DanceStats stats={danceStats} />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography variant="h4">{t('movementsSection')}</Typography>

        <MovementFilters
          search={search}
          difficulty={difficulty}
          status={status}
          isAuthorized={isAuthorized}
          onSearchChange={setSearch}
          onDifficultyChange={setDifficulty}
          onStatusChange={setStatus}
          labels={{
            searchByName: t('searchMovementByName'),
            searchPlaceholder: t('searchMovementPlaceholder'),
            filterByLevel: t('filterByLevel'),
            filterByStatus: t('filterByStatus'),
            allLevels: t('allLevels'),
            allStatuses: t('allStatuses'),
            beginner: t('beginner'),
            intermediate: t('intermediate'),
            advanced: t('advanced'),
            completed: t('completedStatus'),
            notStarted: t('notStarted'),
          }}
        />

        {filteredMovements.length === 0 ? (
          <Typography color="text.secondary">{t('noMovementsFound')}</Typography>
        ) : (
          <MovementGrid
            movements={filteredMovements}
            isAuthorized={isAuthorized}
            onView={(movementId) => navigate(`/dance/${danceId}/movement/${movementId}`)}
          />
        )}
      </Box>
      <AchievementUnlockModal
        achievement={current}
        onClose={dismiss}
      />
    </Box>
  );
}