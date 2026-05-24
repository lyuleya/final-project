import { Card, CardContent, Typography } from '@mui/material';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW } from '../../../shared/theme/app-theme';

type StatCardProps = {
  value: string | number;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        borderRadius: CARD_BORDER_RADIUS.lg,
        boxShadow: CARD_BOX_SHADOW,
        bgcolor: 'background.paper',
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, md: 3 },
          minHeight: 170,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: '2rem', md: '2.5rem' },
            fontWeight: 800,
            color: 'primary.main',
            lineHeight: 1,
          }}
        >
          {value}
        </Typography>

        <Typography
          sx={{
            color: 'text.secondary',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            variant: "body2",
            fontWeight: 600,
          }}
        >
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
}