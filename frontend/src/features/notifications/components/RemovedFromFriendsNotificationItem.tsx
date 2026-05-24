import { Avatar, Box, IconButton, Typography } from '@mui/material';
import PersonRemoveRoundedIcon from '@mui/icons-material/PersonRemoveRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import type { RemovedFromFriendsNotification } from '../hooks/useNotifications';

type Props = {
  notification: RemovedFromFriendsNotification;
  removedYouLabel: string;
  onDismiss: (id: string) => void;
};

export function RemovedFromFriendsNotificationItem({
  notification,
  removedYouLabel,
  onDismiss,
}: Props) {
  return (
    <Box sx={{ px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Avatar
        sx={{
          width: 36,
          height: 36,
          fontSize: 13,
          bgcolor: 'error.light',
          color: 'error.main',
          flexShrink: 0,
        }}
      >
        <PersonRemoveRoundedIcon sx={{ fontSize: 18 }} />
      </Avatar>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 600 }} noWrap>
          {notification.removedByNickname}
        </Typography>
        <Typography sx={{ fontSize: 11, color: 'text.secondary' }} noWrap>
          {removedYouLabel}
        </Typography>
      </Box>

      <IconButton
        size="small"
        onClick={() => onDismiss(notification.id)}
        sx={{
          width: 24,
          height: 24,
          color: 'text.disabled',
          flexShrink: 0,
          '&:hover': { color: 'text.secondary' },
        }}
      >
        <CloseRoundedIcon sx={{ fontSize: 14 }} />
      </IconButton>
    </Box>
  );
}