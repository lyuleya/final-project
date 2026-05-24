import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { resetPassword } from '../api/auth.api';
import { useAuth } from './useAuth';
import { useI18n } from '../../../shared/i18n/useI18n';
import { mapAuthErrorKey } from '../utils/auth-error.utils';
import type { TranslationKey } from '../../../shared/i18n/i18n.types';

export function useResetPasswordForm() {
  const { t } = useI18n();
  const { logout, loginWithToken } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get('token') ?? '';

  useEffect(() => {
    logout();
  }, [logout]);

  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [errorKey, setErrorKey] = useState<TranslationKey | null>(null);
  const [successKey, setSuccessKey] = useState<TranslationKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) {
      setErrorKey('invalidResetToken');
      return;
    }

    const trimmedPassword = newPassword.trim();
    const trimmedConfirm = confirmNewPassword.trim();

    if (!trimmedPassword || !trimmedConfirm) {
      setErrorKey('validationRequired');
      return;
    }

    if (trimmedPassword.length < 8) {
      setErrorKey('validationPasswordMin');
      return;
    }

    if (trimmedPassword !== trimmedConfirm) {
      setErrorKey('passwordsDoNotMatch');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorKey(null);
      setSuccessKey(null);

      const result = await resetPassword({ token, new_password: trimmedPassword });

      loginWithToken(result.token, result.user);
      setSuccessKey('passwordResetSuccess');

      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      setErrorKey(mapAuthErrorKey(error, 'passwordResetFailed'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    fields: { newPassword, confirmNewPassword },
    setters: { setNewPassword, setConfirmNewPassword },
    state: {
      errorMessage: errorKey ? t(errorKey) : '',
      successMessage: successKey ? t(successKey) : '',
      isSubmitting,
    },
    handleSubmit,
  };
}