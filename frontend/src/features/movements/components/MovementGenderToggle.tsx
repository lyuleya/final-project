import { Box, ToggleButton, ToggleButtonGroup } from '@mui/material';
import FemaleRoundedIcon from '@mui/icons-material/FemaleRounded';
import MaleRoundedIcon from '@mui/icons-material/MaleRounded';
import { useI18n } from '../../../shared/i18n/useI18n';

type ModelGender = 'female' | 'male';

type MovementGenderToggleProps = {
  value: ModelGender;
  onChange: (value: ModelGender) => void;
};

export function MovementGenderToggle({
  value,
  onChange,
}: MovementGenderToggleProps) {
  const { t } = useI18n();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, selectedValue: ModelGender | null) => {
          if (selectedValue) {
            onChange(selectedValue);
          }
        }}
        size="small"
        sx={{
          '& .MuiToggleButton-root': {
            borderRadius: '999px',
            px: 2,
            border: '1px solid',
            borderColor: 'divider',
            gap: 0.5,
            '&.Mui-selected': {
              bgcolor: 'primary.light',
              color: 'primary.main',
              borderColor: 'primary.main',
            },
          },
          '& .MuiToggleButtonGroup-grouped': {
            '&:not(:last-of-type)': {
              borderRadius: '999px',
              mr: 0.5,
            },
            '&:not(:first-of-type)': {
              borderRadius: '999px',
              ml: 0.5,
            },
          },
        }}
      >
        <ToggleButton value="female">
          <FemaleRoundedIcon sx={{ fontSize: '1.1rem' }} />
          {t('female')}
        </ToggleButton>

        <ToggleButton value="male">
          <MaleRoundedIcon sx={{ fontSize: '1.1rem' }} />
          {t('male')}
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}