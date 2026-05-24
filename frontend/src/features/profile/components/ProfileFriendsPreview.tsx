import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { PublicUser } from '../../auth/types/auth.types';

type ProfileFriendsPreviewProps = {
  title: string;
  seeAllLabel: string;
  emptyText: string;
  chatLabel: string;
  challengeLabel: string;
  friends: PublicUser[];
  onOpenChat: (friendUserId: number) => void;
};

export function ProfileFriendsPreview({
  title,
  seeAllLabel,
  emptyText,
  chatLabel,
  challengeLabel,
  friends,
  onOpenChat,
}: ProfileFriendsPreviewProps) {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography variant="h4">{title}</Typography>

        <Button variant="text" onClick={() => navigate('/friends')}>
          {seeAllLabel} →
        </Button>
      </Box>

      {friends.length === 0 ? (
        <Typography color="text.secondary">{emptyText}</Typography>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: 3,
          }}
        >
          {friends.slice(0, 4).map((friend) => (
            <Card key={friend.id} elevation={0}>
              <CardContent
                sx={{
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>
                    {friend.name}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    @{friend.nickname}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={() => onOpenChat(friend.id)}
                  >
                    {chatLabel}
                  </Button>

                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={() => navigate(`/challenges?opponent=${friend.id}`)}
                  >
                    {challengeLabel}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}