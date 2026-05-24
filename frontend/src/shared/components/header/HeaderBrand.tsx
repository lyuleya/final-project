import { Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useI18n } from '../../i18n/useI18n';

export function HeaderBrand() {
  const { t } = useI18n();

  return (
    <Typography
      component={RouterLink}
      to="/"
      variant="h6"
      sx={{
        textDecoration: 'none',
        color: 'text.primary',
        fontWeight: 800,
        flexShrink: 0,
      }}
    >
      {t('brand')}
    </Typography>
  );
}