import { Box, Button, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { AuthFormCard } from '..//components/AuthFormCard';
import { AuthTextField } from '..//components/AuthTextField';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useForgotPasswordForm } from '../hooks/useForgotPasswordForm';

export function ForgotPasswordPage() {
  const { t } = useI18n();
  const { fields, setters, state, handleSubmit } = useForgotPasswordForm();

  return (
    <AuthFormCard
      title={t('forgotPasswordTitle')}
      subtitle={t('forgotPasswordSubtitle')}
      errorMessage={state.errorMessage}
      successMessage={state.successMessage}
    >
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
      >
        <AuthTextField
          label={t('email')}
          placeholder={t('email')}
          value={fields.email}
          onChange={setters.setEmail}
          required
          inputMode="email"
          autoComplete="email"
        />

        <Button
          type="submit"
          variant="contained"
          disabled={state.isSubmitting}
          fullWidth
        >
          {t('sendResetLink')}
        </Button>

        <Typography
          color="text.secondary"
          sx={{
            textAlign: 'center',
            fontSize: '0.875rem',
          }}
        >
          <Link
            component={RouterLink}
            to="/login"
            underline="none"
            sx={{ color: 'primary.main', fontWeight: 600 }}
          >
            {t('backToLogin')}
          </Link>
        </Typography>
      </Box>
    </AuthFormCard>
  );
}