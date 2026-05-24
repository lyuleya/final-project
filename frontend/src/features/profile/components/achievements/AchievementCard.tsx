import { Box, Card, CardContent, Tooltip, Typography } from '@mui/material';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';

type AchievementCardProps = {
  name: string;
  description: string | null;
  category: string;
  unlockedAt: string | null;
  lockedLabel: string;
};

export function AchievementCard({
  name,
  description,
  unlockedAt,
  lockedLabel,
}: AchievementCardProps) {
  const isUnlocked = Boolean(unlockedAt);

  return (
    <Tooltip
      title={isUnlocked ? new Date(unlockedAt!).toLocaleDateString() : lockedLabel}
      placement="top"
    >
      <Card
        elevation={0}
        sx={{
          opacity: isUnlocked ? 1 : 0.45,
          filter: isUnlocked ? 'none' : 'grayscale(1)',
          transition: 'all 0.25s ease',
          '&:hover': { transform: 'translateY(-4px)', opacity: 1 },
        }}
      >
        <CardContent
          sx={{
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              bgcolor: isUnlocked ? 'primary.light' : 'background.default',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.3rem',
            }}
          >
            {isUnlocked ? (
              <EmojiEventsRoundedIcon sx={{ fontSize: '1.4rem', color: 'primary.main' }} />
            ) : (
              <LockRoundedIcon sx={{ color: 'text.disabled', fontSize: '1.2rem' }} />
            )}
          </Box>

          <Typography
            variant="body2"
            sx={{ fontWeight: 600, lineHeight: 1.3 }}
          >
            {name}
          </Typography>

          {isUnlocked && description ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ lineHeight: 1.3, textAlign: 'center' }}
            >
              {description}
            </Typography>
          ) : null}
        </CardContent>
      </Card>
    </Tooltip>
  );
}