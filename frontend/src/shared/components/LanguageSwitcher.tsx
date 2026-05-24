import { Box, Button } from '@mui/material';
import { useI18n } from '../i18n/useI18n';

const LANGUAGE_LABELS: Record<string, Record<string, string>> = {
  uk: { uk: 'УКР', en: 'АНГ' },
  en: { uk: 'UK', en: 'EN' },
};

export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();

  const labels = LANGUAGE_LABELS[language] ?? LANGUAGE_LABELS.en;

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        p: 0.5,
        borderRadius: '999px',
        bgcolor: 'primary.light',
      }}
    >
      <Button
        size="small"
        variant={language === 'uk' ? 'contained' : 'text'}
        color="primary"
        onClick={() => setLanguage('uk')}
        sx={{ minWidth: 48, borderRadius: '999px' }}
      >
        {labels.uk}
      </Button>

      <Button
        size="small"
        variant={language === 'en' ? 'contained' : 'text'}
        color="primary"
        onClick={() => setLanguage('en')}
        sx={{ minWidth: 48, borderRadius: '999px' }}
      >
        {labels.en}
      </Button>
    </Box>
  );
}