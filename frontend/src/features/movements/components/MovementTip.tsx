import { Box, Typography } from '@mui/material';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import { CARD_BORDER_RADIUS } from '../../../shared/theme/app-theme';

type MovementTipProps = {
  title: string;
  tip: string;
};

export function MovementTip({ title, tip }: MovementTipProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        p: 3,
        borderRadius: CARD_BORDER_RADIUS,
        bgcolor: 'primary.light',
        borderLeft: '4px solid',
        borderColor: 'primary.main',
      }}
    >
      <LightbulbOutlinedIcon
        sx={{
          color: 'primary.main',
          fontSize: '1.4rem',
          flexShrink: 0,
          mt: '2px',
        }}
      />
      <Box>
        <Typography
          variant="caption"
          sx={{
            fontWeight: 700,
            color: 'primary.dark',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            display: 'block',
            mb: 0.5,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: 'primary.dark', lineHeight: 1.7 }}
        >
          {tip}
        </Typography>
      </Box>
    </Box>
  );
}