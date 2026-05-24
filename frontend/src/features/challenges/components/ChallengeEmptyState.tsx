import { Box, Button, Typography } from '@mui/material';

type ChallengeEmptyStateProps = {
  title: string;
  actionLabel: string;
  onAction: () => void;
  isActionDisabled?: boolean;
};

export function ChallengeEmptyState({
  title,
  actionLabel,
  onAction,
  isActionDisabled = false,
}: ChallengeEmptyStateProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography color="text.secondary">{title}</Typography>

      <Button
        variant="contained"
        disabled={isActionDisabled}
        onClick={onAction}
        sx={{ alignSelf: 'flex-start' }}
      >
        {actionLabel}
      </Button>
    </Box>
  );
}
