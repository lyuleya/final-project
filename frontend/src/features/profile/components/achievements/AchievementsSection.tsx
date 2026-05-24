import { Box, Typography } from '@mui/material';
import type { AchievementDto } from '../../types/achievements.types';
import { AchievementCard } from './AchievementCard';

const CATEGORY_ORDER = ['moves', 'dances', 'streak', 'social'];

type AchievementsSectionProps = {
  title: string;
  lockedLabel: string;
  categoryLabels: Record<string, string>;
  achievements: AchievementDto[];
  language: string;
};

export function AchievementsSection({
  title,
  lockedLabel,
  categoryLabels,
  achievements,
  language,
}: AchievementsSectionProps) {
  const grouped = CATEGORY_ORDER.reduce<Record<string, AchievementDto[]>>(
    (acc, category) => {
      acc[category] = achievements.filter((a) => a.category === category);
      return acc;
    },
    {},
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h4">{title}</Typography>

      {CATEGORY_ORDER.map((category) => (
        <Box key={category} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h6" color="text.secondary">
            {categoryLabels[category]}
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(3, 1fr)',
                md: 'repeat(6, 1fr)',
              },
              gap: 2,
            }}
          >
            {grouped[category].map((achievement) => (
              <AchievementCard
                key={achievement.id}
                name={language === 'uk' ? achievement.name_uk : achievement.name_en}
                description={language === 'uk' ? achievement.description_uk : achievement.description_en}
                category={achievement.category}
                unlockedAt={achievement.unlocked_at}
                lockedLabel={lockedLabel}
              />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}