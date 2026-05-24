import { Box, Card, CardContent, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import { CARD_BORDER_RADIUS } from '../../../../shared/theme/app-theme';

type MovementCardProps = {
  name: string;
  difficulty: string;
  isCompleted: boolean;
  isAuthorized: boolean;
  onView?: () => void;
};

export function MovementCard({
  name,
  difficulty,
  isCompleted,
  isAuthorized,
  onView,
}: MovementCardProps) {
  return (
    <Card
      elevation={0}
      onClick={onView}
      sx={{
        height: '100%',
        borderRadius: CARD_BORDER_RADIUS.md,
        cursor: onView ? 'pointer' : 'default',
        transition: 'all 0.25s ease',
        border: '1px solid',
        borderColor: isAuthorized && isCompleted ? 'primary.main' : 'divider',
        '&:hover': onView ? {
          transform: 'translateY(-6px)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
        } : {},
      }}
    >
      <CardContent
        sx={{
          p: 3,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
          <Typography variant="h4" sx={{ lineHeight: 1.3, flex: 1 }}>
            {name}
          </Typography>

          {isAuthorized ? (
            isCompleted ? (
              <CheckCircleRoundedIcon
                sx={{ color: 'primary.main', fontSize: '1.4rem', flexShrink: 0 }}
              />
            ) : (
              <RadioButtonUncheckedRoundedIcon
                sx={{ color: 'text.disabled', fontSize: '1.4rem', flexShrink: 0 }}
              />
            )
          ) : null}
        </Box>

        <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'flex-start' }}>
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
        </Box>
      </CardContent>
    </Card>
  );
}