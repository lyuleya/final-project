import { Box, Button, Card, CardContent, Paper, TextField, Typography } from '@mui/material';
import type { SearchUserResult } from '../../auth/types/auth.types';
import { getUserInitials } from '../../../shared/utils/user.utils';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW_HOVER, PANEL_BOX_SHADOW } from '../../../shared/theme/app-theme';

type FindFriendsPanelProps = {
  searchValue: string;
  searchPlaceholder: string;
  emptyText: string;
  noResultsText: string;
  addFriendLabel: string;
  alreadyFriendsLabel: string;
  requestSentLabel: string;
  incomingRequestLabel: string;
  onSearchChange: (value: string) => void;
  onSendRequest: (userId: number) => void | Promise<void>;
  results: SearchUserResult[];
  isSearching: boolean;
  sendingToUserId: number | null;
};

function getActionLabel(
  user: SearchUserResult,
  labels: {
    addFriendLabel: string;
    alreadyFriendsLabel: string;
    requestSentLabel: string;
    incomingRequestLabel: string;
  },
) {
  if (user.friendship_status === 'accepted') return labels.alreadyFriendsLabel;
  if (user.friendship_status === 'pending_outgoing') return labels.requestSentLabel;
  if (user.friendship_status === 'pending_incoming') return labels.incomingRequestLabel;
  return labels.addFriendLabel;
}

function isActionDisabled(user: SearchUserResult, sendingToUserId: number | null) {
  return (
    sendingToUserId === user.id ||
    user.friendship_status === 'accepted' ||
    user.friendship_status === 'pending_outgoing' ||
    user.friendship_status === 'pending_incoming'
  );
}

export function FindFriendsPanel({
  searchValue,
  searchPlaceholder,
  noResultsText,
  addFriendLabel,
  alreadyFriendsLabel,
  requestSentLabel,
  incomingRequestLabel,
  onSearchChange,
  onSendRequest,
  results,
  isSearching,
  sendingToUserId,
}: FindFriendsPanelProps) {
  const hasSearch = searchValue.trim().length > 0;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: CARD_BORDER_RADIUS.lg,
          bgcolor: 'background.paper',
          boxShadow: PANEL_BOX_SHADOW,
        }}
      >
        <TextField
          fullWidth
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '999px',
              bgcolor: 'background.default',
              minHeight: 48,
              px: 1,
            },
            '& .MuiOutlinedInput-root.Mui-focused': {
              bgcolor: 'background.paper',
            },
          }}
        />
      </Paper>

      {hasSearch && !isSearching && results.length === 0 ? (
        <Typography color="text.secondary">{noResultsText}</Typography>
      ) : null}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {results.map((user) => (
          <Card
            key={user.id}
            elevation={0}
            sx={{
              height: '100%',
              borderRadius: CARD_BORDER_RADIUS.md,
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: CARD_BOX_SHADOW_HOVER,
              },
            }}
          >
            <CardContent
              sx={{
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                textAlign: 'center',
              }}
            >
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F3EAF3 0%, #824880 100%)',
                  color: 'common.white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.35rem',
                  fontWeight: 600,
                }}
              >
                {getUserInitials(user.name)}
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 600 }}>{user.name}</Typography>

                <Typography variant="body1" color="text.secondary">
                  @{user.nickname}
                </Typography>
              </Box>

              <Button
                variant={
                  user.friendship_status === 'none' || user.friendship_status === 'rejected'
                    ? 'contained'
                    : 'outlined'
                }
                fullWidth
                disabled={isActionDisabled(user, sendingToUserId)}
                onClick={() => void onSendRequest(user.id)}
                sx={{ mt: 'auto' }}
              >
                {getActionLabel(user, {
                  addFriendLabel,
                  alreadyFriendsLabel,
                  requestSentLabel,
                  incomingRequestLabel,
                })}
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
