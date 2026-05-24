import { Box, Button, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { AuthFormCard } from '../components/AuthFormCard';
import { AuthTextField } from '../components/AuthTextField';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useResetPasswordForm } from '../hooks/useResetPasswordForm';

export function ResetPasswordPage() {
  const { t } = useI18n();
  const { fields, setters, state, handleSubmit } = useResetPasswordForm();

  return (
    <AuthFormCard
      title={t('resetPasswordTitle')}
      subtitle={t('resetPasswordSubtitle')}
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
          label={t('newPassword')}
          placeholder={t('newPassword')}
          value={fields.newPassword}
          onChange={setters.setNewPassword}
          required
          type="password"
          autoComplete="new-password"
        />

        <AuthTextField
          label={t('confirmNewPassword')}
          placeholder={t('confirmNewPassword')}
          value={fields.confirmNewPassword}
          onChange={setters.setConfirmNewPassword}
          required
          type="password"
          autoComplete="new-password"
        />

        <Button
          type="submit"
          variant="contained"
          disabled={state.isSubmitting}
          fullWidth
        >
          {t('save')}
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