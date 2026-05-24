import { Box, Button, Chip, LinearProgress, Paper, Typography } from '@mui/material';
import { useI18n } from '../../../shared/i18n/useI18n';
import {
  CARD_BORDER_RADIUS,
  CARD_BOX_SHADOW,
  CARD_BOX_SHADOW_HOVER,
} from '../../../shared/theme/app-theme';
import type { ChallengeDuel, DuelProgress, DuelStatus } from '../types/challenges.types';
import type { TranslationKey } from '../../../shared/i18n/i18n.types';

type Props = {
  duel: ChallengeDuel;
  currentUserId: number;
  progress?: DuelProgress;
  isProcessing: boolean;
  onAccept: () => void;
  onDecline: () => void;
};

const STATUS_COLORS: Record<DuelStatus, 'primary' | 'success' | 'default'> = {
  pending: 'primary',
  active: 'primary',
  completed: 'success',
  declined: 'default',
  expired: 'default',
  cancelled: 'default',
};

const STATUS_LABEL_KEYS: Record<DuelStatus, TranslationKey> = {
  pending: 'duelStatusPending',
  active: 'duelStatusActive',
  completed: 'duelStatusCompleted',
  declined: 'duelStatusDeclined',
  expired: 'duelStatusExpired',
  cancelled: 'duelStatusCancelled',
};

export function DuelCard({
  duel,
  currentUserId,
  progress,
  isProcessing,
  onAccept,
  onDecline,
}: Props) {
  const { t } = useI18n();

  const isOpponent = duel.opponent_id === currentUserId;
  const isPending = duel.status === 'pending';
  const isActive = duel.status === 'active';
  const isCompleted = duel.status === 'completed';
  const isExpired = duel.status === 'expired';
  const currentUserWon = isCompleted && duel.winner_id === currentUserId;
  const currentUserLost = isCompleted && duel.winner_id !== null && duel.winner_id !== currentUserId;

  const goal = progress?.goal ?? duel.template_moves_target ?? 0;
  const rawInitiatorValue = progress?.initiator_progress ?? 0;
  const rawOpponentValue = progress?.opponent_progress ?? 0;

  const initiatorIsWinner = isCompleted && duel.winner_id === duel.initiator_id;
  const opponentIsWinner = isCompleted && duel.winner_id === duel.opponent_id;

  const getDisplayValue = (raw: number, participantIsWinner: boolean): number => {
    if (goal === 0) return raw;
    if (isCompleted) return participantIsWinner ? goal : Math.min(raw, goal);
    return raw;
  };

  const initiatorValue = getDisplayValue(rawInitiatorValue, initiatorIsWinner);
  const opponentValue = getDisplayValue(rawOpponentValue, opponentIsWinner);

  const initiatorPercent = goal > 0 ? Math.min((initiatorValue / goal) * 100, 100) : 0;
  const opponentPercent = goal > 0 ? Math.min((opponentValue / goal) * 100, 100) : 0;

  const endsAt = duel.ends_at
    ? new Date(duel.ends_at).toLocaleDateString('uk-UA')
    : null;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: CARD_BORDER_RADIUS.md,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: CARD_BOX_SHADOW,
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: CARD_BOX_SHADOW_HOVER,
        },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
        <Box>
          <Typography variant="h5">
            {duel.template_title_uk}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {duel.template_duration_days} {t('daysShort')}
            {endsAt && ` · ${t('duelDeadline')} ${endsAt}`}
          </Typography>
        </Box>
        <Chip
          label={t(STATUS_LABEL_KEYS[duel.status])}
          color={currentUserLost ? 'error' : currentUserWon ? 'success' : STATUS_COLORS[duel.status]}
          size="small"
          sx={{ borderRadius: '999px', flexShrink: 0 }}
        />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <ParticipantProgress
          username={duel.initiator_username}
          youLabel={t('duelYou')}
          value={initiatorValue}
          percent={initiatorPercent}
          goal={goal}
          isWinner={isCompleted && duel.winner_id === duel.initiator_id}
          isLoser={isCompleted && duel.winner_id !== null && duel.winner_id !== duel.initiator_id}
          isExpired={isExpired}
          isCurrentUser={duel.initiator_id === currentUserId}
        />
        <ParticipantProgress
          username={duel.opponent_username}
          youLabel={t('duelYou')}
          value={opponentValue}
          percent={opponentPercent}
          goal={goal}
          isWinner={isCompleted && duel.winner_id === duel.opponent_id}
          isLoser={isCompleted && duel.winner_id !== null && duel.winner_id !== duel.opponent_id}
          isExpired={isExpired}
          isCurrentUser={duel.opponent_id === currentUserId}
        />
      </Box>

      {isExpired && (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {t('duelExpiredMessage')}
        </Typography>
      )}

      {isPending && isOpponent && (
        <Box sx={{ display: 'flex', gap: 1.5, mt: 0.5 }}>
          <Button
            variant="contained"
            size="small"
            disabled={isProcessing}
            onClick={onAccept}
          >
            {t('accept')}
          </Button>
          <Button
            variant="outlined"
            size="small"
            color="inherit"
            disabled={isProcessing}
            onClick={onDecline}
            sx={{ color: 'text.secondary' }}
          >
            {t('reject')}
          </Button>
        </Box>
      )}

      {isActive && !progress && (
        <LinearProgress color="primary" sx={{ borderRadius: '999px' }} />
      )}
    </Paper>
  );
}

type ParticipantProgressProps = {
  username: string;
  youLabel: string;
  value: number;
  percent: number;
  goal: number;
  isWinner: boolean;
  isLoser: boolean;
  isExpired: boolean;
  isCurrentUser: boolean;
};

function ParticipantProgress({
  username,
  youLabel,
  value,
  percent,
  goal,
  isWinner,
  isLoser,
  isExpired,
  isCurrentUser,
}: ParticipantProgressProps) {
  const barColor = isExpired ? 'error' : isWinner ? 'success' : isLoser ? 'error' : 'primary';
  const labelColor = isExpired
    ? 'error.main'
    : isWinner
      ? 'success.main'
      : isLoser
        ? 'error.main'
        : 'text.primary';

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
        <Typography
          variant="body2"
          sx={{ fontWeight: isCurrentUser ? 600 : 400, color: labelColor }}
        >
          {username} {isCurrentUser && youLabel} {isWinner && '🏆'}
        </Typography>
        {goal > 0 && (
          <Typography variant="caption" sx={{ color: 'text.secondary', flexShrink: 0 }}>
            {value} / {goal}
          </Typography>
        )}
      </Box>
      <LinearProgress
        variant="determinate"
        value={percent}
        color={barColor}
        sx={{ borderRadius: '999px', height: 7 }}
      />
    </Box>
  );
}
