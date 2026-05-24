import { Box, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { CARD_BORDER_RADIUS, PANEL_BOX_SHADOW } from '../../../../shared/theme/app-theme';

type CatalogFiltersProps = {
  search: string;
  difficulty: string;
  onSearchChange: (value: string) => void;
  onDifficultyChange: (value: string) => void;
  labels: {
    searchName: string;
    searchPlaceholder: string;
    difficultyLevel: string;
    allLevels: string;
    beginner: string;
    intermediate: string;
    advanced: string;
  };
};

export function CatalogFilters({
  search,
  difficulty,
  onSearchChange,
  onDifficultyChange,
  labels,
}: CatalogFiltersProps) {
  function handleDifficultyChange(event: SelectChangeEvent) {
    onDifficultyChange(event.target.value);
  }

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: CARD_BORDER_RADIUS.lg,
        bgcolor: 'background.paper',
        boxShadow: PANEL_BOX_SHADOW,
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 300px' },
          gap: 2,
          alignItems: 'end',
        }}
      >
        <Box>
          <Typography variant="body1" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
            {labels.searchName}
          </Typography>

          <TextField
            fullWidth
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={labels.searchPlaceholder}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '999px',
                bgcolor: 'background.default',
                minHeight: 48,
                px: 1,
              },
              '& .MuiOutlinedInput-root.Mui-focused': {
                bgcolor: 'background.paper',
              },
            }}
          />
        </Box>

        <Box>
          <Typography variant="body1" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
            {labels.difficultyLevel}
          </Typography>

          <Select
            fullWidth
            value={difficulty}
            onChange={handleDifficultyChange}
            sx={{
              borderRadius: '999px',
              bgcolor: 'background.default',
              minHeight: 48,
              '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
            }}
          >
            <MenuItem value="all">{labels.allLevels}</MenuItem>
            <MenuItem value="beginner">{labels.beginner}</MenuItem>
            <MenuItem value="intermediate">{labels.intermediate}</MenuItem>
            <MenuItem value="advanced">{labels.advanced}</MenuItem>
          </Select>
        </Box>
      </Box>
    </Paper>
  );
}