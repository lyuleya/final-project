import { Avatar, Box, IconButton, Typography } from '@mui/material';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import type { OutgoingRequest } from '../hooks/useNotifications';

type ResolvedRequestNotificationItemProps = {
  request: OutgoingRequest;
  acceptedLabel: string;
  rejectedLabel: string;
  onDismiss: (requestId: number) => void;
};

export function ResolvedRequestNotificationItem({
  request,
  acceptedLabel,
  rejectedLabel,
  onDismiss,
}: ResolvedRequestNotificationItemProps) {
  const isAccepted = request.status === 'accepted';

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
          bgcolor: isAccepted ? 'success.light' : 'error.light',
          color: isAccepted ? 'success.main' : 'error.main',
          flexShrink: 0,
        }}
      >
        <PersonAddRoundedIcon sx={{ fontSize: 18 }} />
      </Avatar>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 600 }} noWrap>
          {request.addressee_name}
        </Typography>

        <Typography
          sx={{
            fontSize: 11,
            color: isAccepted ? 'success.main' : 'error.main',
          }}
        >
          {isAccepted ? acceptedLabel : rejectedLabel}
        </Typography>
      </Box>

      <IconButton
        size="small"
        onClick={() => onDismiss(request.id)}
        sx={{
          width: 24,
          height: 24,
          color: 'text.disabled',
          flexShrink: 0,
          '&:hover': {
            color: 'text.secondary',
          },
        }}
      >
        <CloseRoundedIcon sx={{ fontSize: 14 }} />
      </IconButton>
    </Box>
  );
}