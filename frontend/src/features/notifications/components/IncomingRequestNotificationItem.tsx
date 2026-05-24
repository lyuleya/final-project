import {
  Avatar,
  Box,
  CircularProgress,
  IconButton,
  Typography,
} from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { getUserInitials } from '../../../shared/utils/user.utils';
import type { FriendshipRequest } from '../../../features/friends/types/friendship.types';

type IncomingRequestNotificationItemProps = {
  request: FriendshipRequest;
  actionLoadingId: number | null;
  onAccept: (requestId: number) => void | Promise<void>;
  onReject: (requestId: number) => void | Promise<void>;
};

export function IncomingRequestNotificationItem({
  request,
  actionLoadingId,
  onAccept,
  onReject,
}: IncomingRequestNotificationItemProps) {
  const isLoading = actionLoadingId === request.id;

  return (
    <Box
      sx={{
        px: 2.5,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
      }}
    >
      <Avatar
        sx={{
          width: 36,
          height: 36,
          fontSize: 13,
          bgcolor: 'primary.light',
          color: 'primary.main',
          flexShrink: 0,
        }}
      >
        {getUserInitials(request.requester_name)}
      </Avatar>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 600 }} noWrap>
          {request.requester_name}
        </Typography>

        <Typography sx={{ fontSize: 11, color: 'text.secondary' }} noWrap>
          @{request.requester_nickname}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
        <IconButton
          size="small"
          onClick={() => void onAccept(request.id)}
          disabled={isLoading}
          sx={{
            width: 30,
            height: 30,
            bgcolor: 'success.light',
            color: 'success.main',
            '&:hover': {
              bgcolor: 'success.light',
              opacity: 0.8,
            },
          }}
        >
          {isLoading ? (
            <CircularProgress size={12} color="inherit" />
          ) : (
            <CheckRoundedIcon sx={{ fontSize: 16 }} />
          )}
        </IconButton>

        <IconButton
          size="small"
          onClick={() => void onReject(request.id)}
          disabled={isLoading}
          sx={{
            width: 30,
            height: 30,
            bgcolor: 'error.light',
            color: 'error.main',
            '&:hover': {
              bgcolor: 'error.light',
              opacity: 0.8,
            },
          }}
        >
          <CloseRoundedIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>
    </Box>
  );
}