import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW_HOVER } from '../../../shared/theme/app-theme';

type FriendCardProps = {
  name: string;
  nickname: string;
  messageLabel: string;
  challengeLabel: string;
  removeLabel: string;
  onMessage: () => void;
  onChallenge: () => void;
  onRemove: () => void;
};

export function FriendCard({
  name,
  nickname,
  messageLabel,
  challengeLabel,
  removeLabel,
  onMessage,
  onChallenge,
  onRemove,
}: FriendCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        borderRadius: CARD_BORDER_RADIUS.md,
        overflow: 'visible',
        border: '1px solid',
        borderColor: 'divider',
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
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          textAlign: 'center',
          overflow: 'visible',
        }}
      >
        <UserAvatar name={name} size={80} />

        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: '1.05rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {name}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            @{nickname}
          </Typography>
        </Box>

        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            <Button variant="outlined" size="small" onClick={onMessage}>
              {messageLabel}
            </Button>
            <Button variant="outlined" size="small" color="primary" onClick={onChallenge}>
              {challengeLabel}
            </Button>
          </Box>
          <Button
            variant="text"
            size="small"
            color="inherit"
            onClick={onRemove}
            sx={{ color: 'text.secondary' }}
          >
            {removeLabel}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}