import { useCallback, useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getDances } from '../api/dances.api';
import { useAuth } from '../../auth/hooks/useAuth';
import { CatalogFilters } from '../components/catalog/CatalogFilters';
import { CatalogHero } from '../components/catalog/CatalogHero';
import { CatalogState } from '../components/catalog/CatalogState';
import { DanceGrid } from '../components/catalog/DanceGrid';
import { useI18n } from '../../../shared/i18n/useI18n';
import type { DanceDto } from '../types/dance.types';
import { filterDances, toDanceGridItem, sortDances } from '../utils/dance.utils';
import { getProgressSummary, type ProgressSummaryItem } from '../../progress/api/progress.api';

export function DanceCatalogPage() {
  const { t, language } = useI18n();
  const { user, isAuthorized } = useAuth();
  const navigate = useNavigate();

  const [dances, setDances] = useState<DanceDto[]>([]);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [progressSummary, setProgressSummary] = useState<ProgressSummaryItem[]>([]);

  useEffect(() => {
    async function loadDances() {
      try {
        setIsLoading(true);
        setErrorMessage('');
        setDances(await getDances());
        if (isAuthorized) {
          try {
            const summary = await getProgressSummary();
            setProgressSummary(summary);
          } catch {
            //
          }
        }
      } catch {
        setErrorMessage(t('error'));
      } finally {
        setIsLoading(false);
      }
    }

    void loadDances();
  }, [t, isAuthorized]);

  const progressMap = useMemo(() => {
    return new Map(progressSummary.map((p) => [p.dance_id, p.completed]));
  }, [progressSummary]);

  const danceGridItems = useMemo(() => {
    return sortDances(filterDances(dances, language, search, difficulty)).map((dance) => ({
      ...toDanceGridItem(dance, language),
      completedCount: isAuthorized ? (progressMap.get(dance.id) ?? 0) : undefined,
    }));
  }, [dances, language, search, difficulty, progressMap, isAuthorized]);

  const handleDanceClick = useCallback(
    (danceId: number) => navigate(`/dance/${danceId}`),
    [navigate],
  );

  function renderContent() {
    if (isLoading) return <CatalogState message={t('loading')} />;
    if (errorMessage) return <CatalogState message={errorMessage} color="error" />;
    if (danceGridItems.length === 0) return (
      <Typography color="text.secondary">{t('noDances')}</Typography>
    );

    return (
      <DanceGrid
        dances={danceGridItems}
        onDanceClick={handleDanceClick}
      />
    );
  }

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }}>
      <CatalogHero
        isAuthorized={isAuthorized}
        name={user?.name}
        title={t('catalogTitle')}
        subtitle={t('catalogSubtitle')}
        welcomeLabel={t('welcome')}
      />

      <CatalogFilters
        search={search}
        difficulty={difficulty}
        onSearchChange={setSearch}
        onDifficultyChange={setDifficulty}
        labels={{
          searchName: t('searchByName'),
          searchPlaceholder: t('searchPlaceholder'),
          difficultyLevel: t('difficultyLevel'),
          allLevels: t('allLevels'),
          beginner: t('beginner'),
          intermediate: t('intermediate'),
          advanced: t('advanced'),
        }}
      />

      {renderContent()}

    </Box>
  );
}