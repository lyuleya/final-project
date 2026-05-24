import { Box, Card, CardContent, LinearProgress, Typography } from '@mui/material';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW_HOVER } from '../../../../shared/theme/app-theme';
import { useI18n } from '../../../../shared/i18n/useI18n';
import { pluralizeMovements } from '../../../../shared/utils/pluralize.utils';

type DanceCardProps = {
  name: string;
  description: string;
  difficulty: string;
  movementsCount: number;
  completedCount?: number;
  onClick: () => void;
};

export function DanceCard({
  name,
  description,
  difficulty,
  movementsCount,
  completedCount,
  onClick,
}: DanceCardProps) {
  const { language } = useI18n();

  return (
    <Card
      elevation={0}
      onClick={onClick}
      sx={{
        height: '100%',
        borderRadius: CARD_BORDER_RADIUS.md,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.25s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: CARD_BOX_SHADOW_HOVER,
        },
      }}
    >
      <CardContent sx={{ p: 3, height: '100%' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>

          <Typography variant="h4">
            {name}
          </Typography>

          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          </Box>

          <Box
            sx={{
              mt: 'auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pt: 2,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                px: 1.5,
                py: 0.5,
                borderRadius: '999px',
                bgcolor: 'primary.light',
                color: 'primary.main',
                fontWeight: 600,
              }}
            >
              {difficulty}
            </Typography>

            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              {movementsCount} {pluralizeMovements(movementsCount, language)}
            </Typography>
          </Box>

          {typeof completedCount === 'number' && movementsCount > 0 ? (
            <Box sx={{ mt: 1.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {completedCount}/{movementsCount}
                </Typography>
                <Typography variant="caption" color="primary.main" sx={{ fontWeight: 600 }}>
                  {Math.round((completedCount / movementsCount) * 100)}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={Math.round((completedCount / movementsCount) * 100)}
                sx={{
                  height: 6,
                  borderRadius: '999px',
                  bgcolor: 'primary.light',
                  '& .MuiLinearProgress-bar': { borderRadius: '999px' },
                }}
              />
            </Box>
          ) : null}
        </Box>
      </CardContent>
    </Card>
  );
}