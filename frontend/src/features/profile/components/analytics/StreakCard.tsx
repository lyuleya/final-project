import { Box, Card, CardContent, Typography } from '@mui/material';

type StreakCardProps = {
  title: string;
  subtitle: string;
  days: number;
};

export function StreakCard({ title, subtitle, days }: StreakCardProps) {
  return (
    <Card elevation={0} sx={{ height: '100%' }}>
      <CardContent
        sx={{
          p: 3,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            bgcolor: 'primary.light',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography
            variant="h3"
            sx={{ color: 'primary.main', fontWeight: 600, lineHeight: 1 }}
          >
            {days}
          </Typography>
        </Box>

        <Typography variant="h5">{title}</Typography>

        <Typography color="text.secondary" sx={{ maxWidth: 200 }}>
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
}