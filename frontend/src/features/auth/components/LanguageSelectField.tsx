import { Box, MenuItem, Select, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import type { SupportedLanguage } from '../types/auth.types';

type LanguageSelectFieldProps = {
  label: string;
  value: SupportedLanguage;
  ukrainianLabel: string;
  englishLabel: string;
  onChange: (value: SupportedLanguage) => void;
};

export function LanguageSelectField({
  label,
  value,
  ukrainianLabel,
  englishLabel,
  onChange,
}: LanguageSelectFieldProps) {
  function handleChange(event: SelectChangeEvent) {
    onChange(event.target.value as SupportedLanguage);
  }

  return (
    <Box>
      <Typography
        variant="body2"
        sx={{
          mb: 1,
          color: 'text.secondary',
          fontWeight: 600,
        }}
      >
        {label}
      </Typography>

      <Select
        fullWidth
        value={value}
        onChange={handleChange}
        sx={{
          borderRadius: '24px',
          bgcolor: 'background.paper',
        }}
      >
        <MenuItem value="uk">{ukrainianLabel}</MenuItem>
        <MenuItem value="en">{englishLabel}</MenuItem>
      </Select>
    </Box>
  );
}