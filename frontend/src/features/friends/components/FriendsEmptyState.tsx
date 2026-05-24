import { Box, Button, Typography } from '@mui/material';

type FriendsEmptyStateProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function FriendsEmptyState({ title, actionLabel, onAction }: FriendsEmptyStateProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography color="text.secondary">{title}</Typography>

      {actionLabel && onAction ? (
        <Button variant="contained" onClick={onAction} sx={{ alignSelf: 'flex-start' }}>
          {actionLabel}
        </Button>
      ) : null}
    </Box>
  );
}