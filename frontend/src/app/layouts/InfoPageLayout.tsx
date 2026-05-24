import type { ReactNode } from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW } from '../../shared/theme/app-theme';


type InfoPageLayoutProps = {
  title: string;
  children: ReactNode;
};

export function InfoPageLayout({ title, children }: InfoPageLayoutProps) {
  return (
    <Card
      elevation={0}
      sx={{ borderRadius: CARD_BORDER_RADIUS.lg, boxShadow: CARD_BOX_SHADOW }}
    >
      <CardContent sx={{ p: { xs: 3, md: 5 } }}>
        <Typography
          variant="h3"
          sx={{ mb: 2, fontSize: { xs: '1.75rem', md: '2.2rem' } }}
        >
          {title}
        </Typography>
        {children}
      </CardContent>
    </Card>
  );
}