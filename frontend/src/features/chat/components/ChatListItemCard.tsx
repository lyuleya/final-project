import { Box, Paper, Typography } from '@mui/material';
import { getUserInitials } from '../../../shared/utils/user.utils';

type ChatListItemCardProps = {
  name: string;
  nickname: string;
  lastMessageText: string;
  lastMessageCreatedAt: string;
  isSelected: boolean;
  unreadCount: number;
  onClick: () => void;
};

export function ChatListItemCard({
  name,
  nickname,
  lastMessageText,
  lastMessageCreatedAt,
  isSelected,
  unreadCount,
  onClick,
}: ChatListItemCardProps) {
  return (
    <Paper
      elevation={0}
      onClick={onClick}
      sx={{
        p: 1.5,
        borderRadius: '18px',
        bgcolor: isSelected || unreadCount > 0 ? 'primary.light' : 'transparent',
        border: '1px solid',
        borderColor: isSelected || unreadCount > 0 ? 'primary.light' : 'transparent',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        boxShadow: unreadCount > 0 && !isSelected ? '0 8px 22px rgba(130, 72, 128, 0.08)' : 'none',
        '&:hover': {
          bgcolor: isSelected || unreadCount > 0 ? 'primary.light' : 'background.default',
        },
      }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: '44px 1fr auto', gap: 1.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #F3EAF3 0%, #824880 100%)',
            color: 'common.white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            flexShrink: 0,
          }}
        >
          {getUserInitials(name)}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontWeight: unreadCount > 0 ? 700 : 600,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {name}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {lastMessageText || `@${nickname}`}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {lastMessageCreatedAt}
          </Typography>

          {unreadCount > 0 ? (
            <Box
              sx={{
                minWidth: 22,
                height: 22,
                px: 0.75,
                borderRadius: '999px',
                bgcolor: 'primary.main',
                color: 'common.white',
                fontSize: '0.75rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {unreadCount}
            </Box>
          ) : null}
        </Box>
      </Box>
    </Paper>
  );
}