import { useState } from 'react';
import { requestPasswordReset } from '../api/auth.api';
import { useI18n } from '../../../shared/i18n/useI18n';
import { isValidEmail } from '../../../shared/utils/validation.utils';
import type { TranslationKey } from '../../../shared/i18n/i18n.types';

export function useForgotPasswordForm() {
  const { t } = useI18n();

  const [email, setEmail] = useState('');
  const [errorKey, setErrorKey] = useState<TranslationKey | null>(null);
  const [successKey, setSuccessKey] = useState<TranslationKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = email.trim();

    if (!normalizedEmail) {
      setErrorKey('validationRequired');
      return;
    }

    if (!isValidEmail(normalizedEmail)) {
      setErrorKey('validationInvalidEmail');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorKey(null);
      setSuccessKey(null);

      await requestPasswordReset(normalizedEmail);
      setSuccessKey('resetLinkSent');
      setEmail('');
    } catch {
      setErrorKey('passwordResetFailed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    fields: { email },
    setters: { setEmail },
    state: {
      errorMessage: errorKey ? t(errorKey) : '',
      successMessage: successKey ? t(successKey) : '',
      isSubmitting,
    },
    handleSubmit,
  };
}