import { Box, Card, CardContent, Typography } from '@mui/material';
import HourglassEmptyRoundedIcon from '@mui/icons-material/HourglassEmptyRounded';
import { UserAvatar } from '../../../shared/components/UserAvatar';

type SentRequestCardProps = {
  name: string;
  nickname: string;
  createdAt: string;
  pendingLabel: string;
};

export function SentRequestCard({ name, nickname, createdAt, pendingLabel }: SentRequestCardProps) {
  return (
    <Card elevation={0}>
      <CardContent
        sx={{
          p: 3,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '64px 1fr auto' },
          gap: 2,
          alignItems: 'center',
        }}
      >
        <UserAvatar name={name} size={64} />

        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 600 }}>{name}</Typography>

          <Typography variant="body1" color="text.secondary">
            @{nickname}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {new Date(createdAt).toLocaleString()}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 0.75,
            borderRadius: '999px',
            bgcolor: 'background.default',
            color: 'text.secondary',
            whiteSpace: 'nowrap',
          }}
        >
          <HourglassEmptyRoundedIcon sx={{ fontSize: '0.9rem' }} />
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            {pendingLabel}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}