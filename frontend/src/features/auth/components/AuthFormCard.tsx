import type { ReactNode } from 'react';
import { Alert, Box, Paper, Typography } from '@mui/material';
import { CARD_BORDER_RADIUS } from '../../../shared/theme/app-theme';

type AuthFormCardProps = {
  title: string;
  subtitle: string;
  errorMessage?: string;
  successMessage?: string;
  children: ReactNode;
  maxWidth?: number;
};

export function AuthFormCard({
  title,
  subtitle,
  errorMessage,
  successMessage,
  children,
  maxWidth = 420,
}: AuthFormCardProps) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: maxWidth,
          p: { xs: 3, md: 5 },
          borderRadius: CARD_BORDER_RADIUS.lg,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.05)',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h3"
              sx={{ mb: 1, fontSize: { xs: '1.75rem', md: '2.2rem' } }}
            >
              {title}
            </Typography>

            <Typography color="text.secondary">
              {subtitle}
            </Typography>
          </Box>

          {errorMessage ? (
            <Alert severity="error" sx={{ borderRadius: '16px', alignItems: 'center' }}>
              {errorMessage}
            </Alert>
          ) : null}

          {successMessage ? (
            <Alert severity="success" sx={{ borderRadius: '16px', alignItems: 'center' }}>
              {successMessage}
            </Alert>
          ) : null}

          {children}
        </Box>
      </Paper>
    </Box>
  );
}