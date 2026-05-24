import { Box } from '@mui/material';
import { getUserInitials } from '../utils/user.utils';

type UserAvatarProps = {
  name: string;
  size?: number;
};

export function UserAvatar({ name, size = 64 }: UserAvatarProps) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #F3EAF3 0%, #824880 100%)',
        color: 'common.white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: `${size * 0.3}px`,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {getUserInitials(name)}
    </Box>
  );
}