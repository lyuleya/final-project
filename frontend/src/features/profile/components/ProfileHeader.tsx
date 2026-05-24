import { Box, Button, Card, CardContent, Typography } from '@mui/material';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { AVATAR_BOX_SHADOW, CARD_BOX_SHADOW, CARD_BORDER_RADIUS } from '../../../shared/theme/app-theme';

type ProfileHeaderProps = {
  name: string;
  nickname: string;
  email: string;
  onEditClick: () => void;
  editLabel: string;
};

export function ProfileHeader({
  name,
  nickname,
  email,
  onEditClick,
  editLabel,
}: ProfileHeaderProps) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: CARD_BORDER_RADIUS.xl,
        boxShadow: CARD_BOX_SHADOW,
        bgcolor: 'background.paper',
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 5 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 2,
          }}
        >
          <Box sx={{ boxShadow: AVATAR_BOX_SHADOW, borderRadius: '50%' }}>
            <UserAvatar name={name} size={108} />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}
            >
              {name}
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: '1rem' }}>
              @{nickname}
            </Typography>

            <Typography color="text.secondary">
              {email}
            </Typography>
          </Box>

          <Button
            variant="outlined"
            onClick={onEditClick}
            sx={{ borderRadius: '999px', px: 4, py: 1.25 }}
          >
            {editLabel}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}