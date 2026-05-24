import { Box, Button } from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';

type MovementNavigationProps = {
  backLabel: string;
  previousLabel: string;
  nextLabel: string;
  hasPrev: boolean;
  hasNext: boolean;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function MovementNavigation({
  backLabel,
  previousLabel,
  nextLabel,
  hasPrev,
  hasNext,
  onBack,
  onPrev,
  onNext,
}: MovementNavigationProps) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
      <Button
        variant="text"
        startIcon={<ArrowBackIosNewRoundedIcon sx={{ fontSize: '0.85rem' }} />}
        onClick={onBack}
        sx={{
          color: 'text.secondary',
          px: 0,
          '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
        }}
      >
        {backLabel}
      </Button>

      <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<ArrowBackIosNewRoundedIcon sx={{ fontSize: '0.75rem' }} />}
          disabled={!hasPrev}
          onClick={onPrev}
          sx={{ borderRadius: '999px' }}
        >
          {previousLabel}
        </Button>
        <Button
          variant="outlined"
          size="small"
          endIcon={<ArrowForwardIosRoundedIcon sx={{ fontSize: '0.75rem' }} />}
          disabled={!hasNext}
          onClick={onNext}
          sx={{ borderRadius: '999px' }}
        >
          {nextLabel}
        </Button>
      </Box>
    </Box>
  );
}