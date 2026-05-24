import { Box, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { CARD_BORDER_RADIUS, PANEL_BOX_SHADOW } from '../../../../shared/theme/app-theme';

type MovementFiltersProps = {
  search: string;
  difficulty: string;
  status: string;
  isAuthorized: boolean;
  onSearchChange: (value: string) => void;
  onDifficultyChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  labels: {
    searchByName: string;
    searchPlaceholder: string;
    filterByLevel: string;
    filterByStatus: string;
    allLevels: string;
    allStatuses: string;
    beginner: string;
    intermediate: string;
    advanced: string;
    completed: string;
    notStarted: string;
  };
};

export function MovementFilters({
  search,
  difficulty,
  status,
  isAuthorized,
  onSearchChange,
  onDifficultyChange,
  onStatusChange,
  labels,
}: MovementFiltersProps) {
  function handleDifficultyChange(event: SelectChangeEvent) {
    onDifficultyChange(event.target.value);
  }

  function handleStatusChange(event: SelectChangeEvent) {
    onStatusChange(event.target.value);
  }

  const selectSx = {
    borderRadius: '999px',
    bgcolor: 'background.default',
    minHeight: 48,
    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      border: '1.5px solid',
      borderColor: 'primary.main',
    },
  };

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
          gridTemplateColumns: {
            xs: '1fr',
            md: isAuthorized ? '1fr 200px 200px' : '1fr 200px',
          },
          gap: 2,
          alignItems: 'end',
        }}
      >
        <Box>
          <Typography variant="body1" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
            {labels.searchByName}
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
            {labels.filterByLevel}
          </Typography>
          <Select fullWidth value={difficulty} onChange={handleDifficultyChange} sx={selectSx}>
            <MenuItem value="all">{labels.allLevels}</MenuItem>
            <MenuItem value="beginner">{labels.beginner}</MenuItem>
            <MenuItem value="intermediate">{labels.intermediate}</MenuItem>
            <MenuItem value="advanced">{labels.advanced}</MenuItem>
          </Select>
        </Box>

        {isAuthorized ? (
          <Box>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: 600, color: 'text.secondary' }}>
              {labels.filterByStatus}
            </Typography>
            <Select fullWidth value={status} onChange={handleStatusChange} sx={selectSx}>
              <MenuItem value="all">{labels.allStatuses}</MenuItem>
              <MenuItem value="completed">{labels.completed}</MenuItem>
              <MenuItem value="not_started">{labels.notStarted}</MenuItem>
            </Select>
          </Box>
        ) : null}
      </Box>
    </Paper>
  );
}