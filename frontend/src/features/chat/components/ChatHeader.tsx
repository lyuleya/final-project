import { Box, IconButton, Typography } from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import { getUserInitials } from '../../../shared/utils/user.utils';

type ChatHeaderProps = {
  title: string;
  subtitle: string;
  hasConversation: boolean;
  onBack: () => void;
};

export function ChatHeader({ title, subtitle, hasConversation, onBack }: ChatHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        pb: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <IconButton
        onClick={onBack}
        sx={{
          display: { xs: 'inline-flex', md: 'none' },
          flexShrink: 0,
        }}
      >
        <ArrowBackIosNewRoundedIcon fontSize="small" />
      </IconButton>

      {hasConversation ? (
        <Box
          sx={{
            width: 48,
            height: 48,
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
          {getUserInitials(title)}
        </Box>
      ) : null}

      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            lineHeight: 1.1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {subtitle}
        </Typography>
      </Box>
    </Box>
  );
}