import { Box, Typography } from '@mui/material';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';

type NotificationEmptyStateProps = {
  message: string;
};

export function NotificationEmptyState({
  message,
}: NotificationEmptyStateProps) {
  return (
    <Box
      sx={{
        py: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <NotificationsRoundedIcon sx={{ fontSize: 36, color: 'grey.300' }} />

      <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
        {message}
      </Typography>
    </Box>
  );
}