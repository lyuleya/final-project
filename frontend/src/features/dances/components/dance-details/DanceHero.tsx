import { Box, Button, Typography } from '@mui/material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';

type DanceHeroProps = {
  name: string;
  description: string;
  backLabel: string;
  onBack: () => void;
};

export function DanceHero({ name, description, backLabel, onBack }: DanceHeroProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Button
        variant="text"
        startIcon={<ArrowBackIosNewRoundedIcon sx={{ fontSize: '0.85rem' }} />}
        onClick={onBack}
        sx={{
          alignSelf: 'flex-start',
          color: 'text.secondary',
          px: 0,
          '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
        }}
      >
        {backLabel}
      </Button>

      <Box>
        <Typography
          variant="h2"
          sx={{ mb: 1.5, fontSize: { xs: '2rem', md: '2.8rem' } }}
        >
          {name}
        </Typography>

        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>
      </Box>
    </Box>
  );
}