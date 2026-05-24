import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { ActivityChart } from './ActivityChart';
import { DanceProgressChart } from './DanceProgressChart';
import { DifficultyDistributionChart } from './DifficultyDistributionChart';
import { StreakCard } from './StreakCard';

type ActivityItem = { day: string; minutes: number };
type DanceProgressItem = { name: string; completed: number; total: number };
type DifficultyItem = { name: string; value: number };
type AnalyticsTab = 'activity' | 'progress' | 'difficulty' | 'streak';

type ProfileAnalyticsSectionProps = {
  title: string;
  activityTitle: string;
  danceProgressTitle: string;
  difficultyTitle: string;
  streakTitle: string;
  streakSubtitle: string;
  streakDays: number;
  activityTooltipLabel: string;
  activityData: ActivityItem[];
  danceProgressData: DanceProgressItem[];
  difficultyData: DifficultyItem[];
};

export function ProfileAnalyticsSection({
  title,
  activityTitle,
  danceProgressTitle,
  difficultyTitle,
  streakTitle,
  streakSubtitle,
  streakDays,
  activityTooltipLabel,
  activityData,
  danceProgressData,
  difficultyData,
}: ProfileAnalyticsSectionProps) {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('activity');

  const tabs: Array<{ id: AnalyticsTab; label: string }> = [
    { id: 'activity', label: activityTitle },
    { id: 'progress', label: danceProgressTitle },
    { id: 'difficulty', label: difficultyTitle },
    { id: 'streak', label: streakTitle },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h4" sx={{ mb: 1.5 }}>{title}</Typography>

      <Box
        role="tablist"
        sx={{
          display: 'flex',
          gap: '4px',
          p: '4px',
          mb: 2,
          bgcolor: 'grey.100',
          borderRadius: '14px',
          width: '100%',
          overflowX: 'auto',
          flexShrink: 0,
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none',
        }}
      >
        {tabs.map((tab) => (
          <Box
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            sx={{
              px: 2.5,
              py: 1,
              borderRadius: '10px',
              fontSize: '0.875rem',
              fontWeight: activeTab === tab.id ? 600 : 400,
              cursor: 'pointer',
              flexShrink: 0,
              whiteSpace: 'nowrap',
              userSelect: 'none',
              transition: 'all 0.15s ease',
              color: activeTab === tab.id ? 'primary.main' : 'text.secondary',
              bgcolor: activeTab === tab.id ? 'primary.light' : 'transparent',
              boxShadow: 'none',
              '&:hover': {
                color: 'primary.main',
              },
            }}
          >
            {tab.label}
          </Box>
        ))}
      </Box>

      <Box role="tabpanel">

        {activeTab === 'activity' && (
          <ActivityChart
            title={activityTitle}
            tooltipLabel={activityTooltipLabel}
            data={activityData}
          />
        )}

        {activeTab === 'progress' && (
          <DanceProgressChart
            title={danceProgressTitle}
            data={danceProgressData}
          />
        )}

        {activeTab === 'difficulty' && (
          <DifficultyDistributionChart
            title={difficultyTitle}
            data={difficultyData}
          />
        )}

        {activeTab === 'streak' && (
          <StreakCard
            title={streakTitle}
            subtitle={streakSubtitle}
            days={streakDays}
          />
        )}
      </Box>
    </Box>
  );
}

