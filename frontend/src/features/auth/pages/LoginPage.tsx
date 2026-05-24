import { Box, Button, Checkbox, FormControlLabel, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useI18n } from '../../../shared/i18n/useI18n';
import { AuthFormCard, AuthTextField } from '../components';
import { useLoginForm } from '../hooks/useLoginForm';

export function LoginPage() {
  const { t } = useI18n();
  const { fields, setters, state, handleSubmit } = useLoginForm();

  return (
    <AuthFormCard
      title={t('login')}
      subtitle={t('signInSubtitle')}
      errorMessage={state.errorMessage}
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
          type="text"
          inputMode="email"
          autoComplete="email"
        />

        <AuthTextField
          label={t('password')}
          placeholder={t('password')}
          value={fields.password}
          onChange={setters.setPassword}
          required
          type="password"
          autoComplete="current-password"
        />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={fields.shouldRemember}
                onChange={(event) => setters.setShouldRemember(event.target.checked)}
                size="small"
              />
            }
            label={t('rememberMe')}
            sx={{
              color: 'text.secondary',
              '& .MuiFormControlLabel-label': {
                fontSize: '0.875rem',
              },
            }}
          />

          <Link
            component={RouterLink}
            to="/forgot-password"
            underline="none"
            sx={{
              color: 'text.secondary',
              fontSize: '0.875rem',
              fontWeight: 500,
              '&:hover': {
                color: 'primary.main',
              },
            }}
          >
            {t('forgotPassword')}
          </Link>
        </Box>

        <Button
          type="submit"
          variant="contained"
          disabled={state.isSubmitting}
          fullWidth
        >
          {t('submitLogin')}
        </Button>

        <Typography
          color="text.secondary"
          sx={{
            textAlign: 'center',
            fontSize: '0.875rem',
            mt: 1,
          }}
        >
          {t('dontHaveAccount')}{' '}
          <Link
            component={RouterLink}
            to="/register"
            underline="none"
            sx={{ color: 'primary.main', fontWeight: 600 }}
          >
            {t('register')}
          </Link>
        </Typography>
      </Box>
    </AuthFormCard>
  );
}