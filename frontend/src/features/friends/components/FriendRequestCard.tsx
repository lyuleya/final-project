import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { UserAvatar } from '../../../shared/components/UserAvatar';

type FriendRequestCardProps = {
  name: string;
  nickname: string;
  createdAt: string;
  acceptLabel: string;
  rejectLabel: string;
  onAccept: () => void;
  onReject: () => void;
  isProcessing?: boolean;
};

export function FriendRequestCard({
  name,
  nickname,
  createdAt,
  acceptLabel,
  rejectLabel,
  onAccept,
  onReject,
  isProcessing = false,
}: FriendRequestCardProps) {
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
            gap: 1,
            justifyContent: { xs: 'stretch', sm: 'flex-end' },
          }}
        >
          <Button variant="contained" size="small" disabled={isProcessing} onClick={onAccept}>
            {acceptLabel}
          </Button>
          <Button variant="outlined" size="small" disabled={isProcessing} onClick={onReject}>
            {rejectLabel}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}