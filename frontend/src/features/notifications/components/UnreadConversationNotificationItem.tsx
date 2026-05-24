import { Avatar, Badge, Box, Typography } from '@mui/material';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import { getUserInitials } from '../../../shared/utils/user.utils';
import type { Conversation } from '../../../features/chat/types/chat.types';

type UnreadConversationNotificationItemProps = {
  conversation: Conversation;
  onOpenChat: (conversationId: number) => void;
};

export function UnreadConversationNotificationItem({
  conversation,
  onOpenChat,
}: UnreadConversationNotificationItemProps) {
  return (
    <Box
      onClick={() => onOpenChat(conversation.id)}
      sx={{
        px: 2.5,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        cursor: 'pointer',
        transition: 'background 0.15s',
        '&:hover': {
          bgcolor: 'grey.50',
        },
      }}
    >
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
        {getUserInitials(conversation.other_user_name)}
      </Avatar>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography sx={{ fontSize: 13, fontWeight: 600 }} noWrap>
            {conversation.other_user_name}
          </Typography>

          <Badge
            badgeContent={Number(conversation.unread_count)}
            color="primary"
            max={9}
            sx={{
              ml: 1,
              flexShrink: 0,
              '& .MuiBadge-badge': {
                position: 'static',
                transform: 'none',
                fontSize: 10,
                minWidth: 18,
                height: 18,
              },
            }}
          />
        </Box>

        <Typography
          sx={{
            fontSize: 12,
            color: 'text.secondary',
            maxWidth: 220,
          }}
          noWrap
        >
          {conversation.last_message_text ?? ''}
        </Typography>
      </Box>

      <ChatBubbleOutlineRoundedIcon
        sx={{
          fontSize: 16,
          color: 'primary.main',
          flexShrink: 0,
        }}
      />
    </Box>
  );
}