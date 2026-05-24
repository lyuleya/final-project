import { Avatar, Box, IconButton, Typography } from '@mui/material';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import type { ChallengeDuel } from '../../challenges/types/challenges.types';

type Props = {
  duel: ChallengeDuel;
  acceptedByLabel: string;
  onDismiss: (duelId: number) => void;
};

export function ChallengeAcceptedNotificationItem({ duel, acceptedByLabel, onDismiss }: Props) {
  return (
    <Box sx={{ px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Avatar
        sx={{
          width: 36,
          height: 36,
          fontSize: 13,
          bgcolor: 'success.light',
          color: 'success.main',
          flexShrink: 0,
        }}
      >
        <EmojiEventsRoundedIcon sx={{ fontSize: 18 }} />
      </Avatar>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontSize: 13, fontWeight: 600 }} noWrap>
          {duel.opponent_username}
        </Typography>
        <Typography sx={{ fontSize: 11, color: 'text.secondary' }} noWrap>
          {acceptedByLabel} · {duel.template_title_uk ?? duel.template_title_en ?? '—'}
        </Typography>
      </Box>

      <IconButton
        size="small"
        onClick={() => onDismiss(duel.id)}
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