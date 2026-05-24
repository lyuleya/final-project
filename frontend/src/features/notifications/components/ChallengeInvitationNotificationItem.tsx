import { Avatar, Box, CircularProgress, IconButton, Typography } from '@mui/material';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import type { ChallengeDuel } from '../../challenges/types/challenges.types';

type Props = {
  duel: ChallengeDuel;
  invitedYouLabel: string;
  acceptLabel: string;
  declineLabel: string;
  actionLoadingId: number | null;
  onAccept: (duelId: number) => void | Promise<void>;
  onDecline: (duelId: number) => void | Promise<void>;
};

export function ChallengeInvitationNotificationItem({
  duel,
  invitedYouLabel,
  actionLoadingId,
  onAccept,
  onDecline,
}: Props) {
  const isLoading = actionLoadingId === duel.id;

  return (
    <Box sx={{ px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
        <EmojiEventsRoundedIcon sx={{ fontSize: 18 }} />
      </Avatar>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 600 }} noWrap>
          {duel.initiator_username}
        </Typography>
        <Typography sx={{ fontSize: 11, color: 'text.secondary' }} noWrap>
          {invitedYouLabel} · {duel.template_title_uk}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
        <IconButton
          size="small"
          disabled={isLoading}
          onClick={() => void onAccept(duel.id)}
          sx={{
            width: 30,
            height: 30,
            bgcolor: 'success.light',
            color: 'success.main',
            '&:hover': { bgcolor: 'success.light', opacity: 0.8 },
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
          disabled={isLoading}
          onClick={() => void onDecline(duel.id)}
          sx={{
            width: 30,
            height: 30,
            bgcolor: 'error.light',
            color: 'error.main',
            '&:hover': { bgcolor: 'error.light', opacity: 0.8 },
          }}
        >
          <CloseRoundedIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Box>
    </Box>
  );
}