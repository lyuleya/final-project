import { Box, Typography } from '@mui/material';

type FriendsHeroProps = {
  title: string;
  subtitle: string;
};

export function FriendsHero({ title, subtitle }: FriendsHeroProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
        gap: 3,
        alignItems: 'end',
      }}
    >
      <Box>
        <Typography
          variant="h2"
          sx={{ mb: 1.5, fontSize: { xs: '2rem', md: '2.8rem' } }}
        >
          {title}
        </Typography>

        <Typography color="text.secondary" sx={{ maxWidth: 620 }}>
          {subtitle}
        </Typography>
      </Box>
    </Box>
  );
}