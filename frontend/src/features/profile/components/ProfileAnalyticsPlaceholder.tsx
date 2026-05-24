import { Card, CardContent, Typography } from '@mui/material';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW } from '../../../shared/theme/app-theme';

type ProfileAnalyticsPlaceholderProps = {
  title: string;
  subtitle: string;
};

export function ProfileAnalyticsPlaceholder({
  title,
  subtitle,
}: ProfileAnalyticsPlaceholderProps) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: CARD_BORDER_RADIUS.lg,
        boxShadow: CARD_BOX_SHADOW,
        bgcolor: 'background.paper',
      }}
    >
      <CardContent
        sx={{
          p: { xs: 3, md: 4 },
          minHeight: 240,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: 1.5,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>

        <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
          {subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
}