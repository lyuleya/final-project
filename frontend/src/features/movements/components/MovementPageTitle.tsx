import { Box, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { useI18n } from '../../../shared/i18n/useI18n';

type MovementPageTitleProps = {
  name: string;
  difficulty: string;
  isAuthorized: boolean;
  isCompleted: boolean;
};

export function MovementPageTitle({
  name,
  difficulty,
  isAuthorized,
  isCompleted,
}: MovementPageTitleProps) {
  const { t } = useI18n();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
      <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
        {name}
      </Typography>

      <Typography
        variant="caption"
        sx={{
          px: 1.5,
          py: 0.5,
          borderRadius: '999px',
          bgcolor: 'primary.light',
          color: 'primary.main',
          fontWeight: 600,
        }}
      >
        {difficulty}
      </Typography>

      {isAuthorized && isCompleted ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            px: 1.5,
            py: 0.5,
            borderRadius: '999px',
            bgcolor: 'success.light',
            color: 'success.dark',
          }}
        >
          <CheckCircleRoundedIcon sx={{ fontSize: '1rem' }} />

          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            {t('alreadyCompleted')}
          </Typography>
        </Box>
      ) : null}
    </Box>
  );
}