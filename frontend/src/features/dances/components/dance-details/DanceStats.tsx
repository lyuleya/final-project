import { Box, Card, CardContent, Typography } from '@mui/material';

type StatItem = {
  label: string;
  value: string | number;
};

type DanceStatsProps = {
  stats: StatItem[];
};

export function DanceStats({ stats }: DanceStatsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: `repeat(${stats.length}, 1fr)`,
        },
        gap: 2,
      }}
    >
      {stats.map((stat) => (
        <Card key={stat.label} elevation={0}>
          <CardContent
            sx={{
              p: { xs: 2, md: 3 },
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 400 }}>
              {stat.label}
            </Typography>

            <Typography variant="body1" sx={{ color: 'primary.main', fontWeight: 600 }}>
              {stat.value}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}