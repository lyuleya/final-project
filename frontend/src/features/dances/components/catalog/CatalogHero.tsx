import { Box, Typography } from '@mui/material';

type CatalogHeroProps = {
  isAuthorized: boolean;
  name?: string;
  title: string;
  subtitle: string;
  welcomeLabel: string;
};

export function CatalogHero({
  isAuthorized,
  name,
  title,
  subtitle,
  welcomeLabel,
}: CatalogHeroProps) {
  const heroTitle =
    isAuthorized && name ? `${welcomeLabel}, ${name}` : title;

  return (
    <Box sx={{ textAlign: 'center', pb: { xs: 2, md: 3 } }}>
      <Typography
        variant="h2"
        sx={{ mb: 1.5, fontSize: { xs: '2rem', md: '2.8rem' } }}
      >
        {heroTitle}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ maxWidth: 620, mx: 'auto' }}
      >
        {subtitle}
      </Typography>
    </Box>
  );
}