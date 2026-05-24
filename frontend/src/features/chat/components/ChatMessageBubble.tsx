import { Box, Paper, Typography } from '@mui/material';

type ChatMessageBubbleProps = {
  text: string;
  createdAt: string;
  isMyMessage: boolean;
};

export function ChatMessageBubble({
  text,
  createdAt,
  isMyMessage,
}: ChatMessageBubbleProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: isMyMessage ? 'flex-end' : 'flex-start',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          px: 2,
          py: 1.25,
          maxWidth: { xs: '84%', md: '68%' },
          borderRadius: isMyMessage
            ? '18px 18px 6px 18px'
            : '18px 18px 18px 6px',
          bgcolor: isMyMessage ? 'primary.main' : 'background.default',
          color: isMyMessage ? 'common.white' : 'text.primary',
          boxShadow: isMyMessage ? '0 10px 24px rgba(130, 72, 128, 0.24)' : 'none',
        }}
      >
        <Typography
          sx={{
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            lineHeight: 1.55,
          }}
        >
          {text}
        </Typography>

        <Typography
          variant="caption"
          color={isMyMessage ? 'rgba(255,255,255,0.78)' : 'text.secondary'}
          sx={{
            display: 'block',
            mt: 0.5,
            textAlign: isMyMessage ? 'right' : 'left',
          }}
        >
          {new Date(createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Typography>
      </Paper>
    </Box>
  );
}