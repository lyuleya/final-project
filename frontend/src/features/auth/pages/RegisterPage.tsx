import { Box, Button, Checkbox, FormControlLabel, Link, MenuItem, TextField, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useI18n } from '../../../shared/i18n/useI18n';
import { AuthFormCard, AuthTextField } from '../components';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { FormattedText } from '../../../shared/components/content/FormattedText';
import type { SupportedLanguage } from '../types/auth.types';

export function RegisterPage() {
  const { t } = useI18n();
  const { fields, setters, state, handleSubmit } = useRegisterForm();

  const isSubmitDisabled = state.isSubmitting || !fields.isTermsAccepted;

  return (
    <AuthFormCard
      title={t('register')}
      subtitle={t('registerSubtitle')}
      errorMessage={state.errorMessage}
      maxWidth={680}
    >
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2.5 }}>
          <AuthTextField
            label={t('name')}
            placeholder={t('name')}
            value={fields.name}
            onChange={setters.setName}
            required
            autoComplete="name"
          />

          <AuthTextField
            label={t('nickname')}
            placeholder={t('nickname')}
            value={fields.nickname}
            onChange={setters.setNickname}
            required
            autoComplete="nickname"
          />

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

          <TextField
            select
            label={t('language')}
            value={fields.preferredLanguage}
            onChange={(e) => setters.setPreferredLanguage(e.target.value as SupportedLanguage)}
            fullWidth
          >
            <MenuItem value="uk">{t('ukrainian')}</MenuItem>
            <MenuItem value="en">{t('english')}</MenuItem>
          </TextField>

          <AuthTextField
            label={t('password')}
            placeholder={t('password')}
            value={fields.password}
            onChange={setters.setPassword}
            required
            type="password"
            autoComplete="new-password"
          />

          <AuthTextField
            label={t('confirmNewPassword')}
            placeholder={t('confirmNewPassword')}
            value={fields.confirmPassword}
            onChange={setters.setConfirmPassword}
            required
            type="password"
            autoComplete="new-password"
          />
        </Box>

        <FormControlLabel
          control={
            <Checkbox
              checked={fields.isTermsAccepted}
              onChange={(e) => setters.setIsTermsAccepted(e.target.checked)}
              color="primary"
            />
          }
          label={
            <Typography sx={{ fontSize: '0.875rem' }}>
              <FormattedText text={t('checkbox')} />
            </Typography>
          }
        />

        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitDisabled}
          fullWidth
        >
          {t('submitRegister')}
        </Button>

        <Typography
          color="text.secondary"
          sx={{ textAlign: 'center', fontSize: '0.875rem', mt: 1 }}
        >
          {t('alreadyHaveAccount')}{' '}
          <Link
            component={RouterLink}
            to="/login"
            underline="none"
            sx={{ color: 'primary.main', fontWeight: 600 }}
          >
            {t('login')}
          </Link>
        </Typography>
      </Box>
    </AuthFormCard>
  );
}