import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import { useI18n } from '../../../shared/i18n/useI18n';
import { mapAuthErrorKey } from '../utils/auth-error.utils';
import { normalizeFormFields } from '../utils/normalizeFormFields';
import { isValidEmail } from '../../../shared/utils/validation.utils';
import type { TranslationKey } from '../../../shared/i18n/i18n.types';

export function useLoginForm() {
  const { login } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [shouldRemember, setShouldRemember] = useState(true);
  const [errorKey, setErrorKey] = useState<TranslationKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const { email: normalizedEmail, password: normalizedPassword } =
      normalizeFormFields({ email, password });

    if (!normalizedEmail || !normalizedPassword) {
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

      await login(
        { email: normalizedEmail, password },
        { shouldRemember },
      );

      navigate('/');
    } catch (error) {
      setErrorKey(mapAuthErrorKey(error, 'loginFailed'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    fields: { email, password, shouldRemember },
    setters: { setEmail, setPassword, setShouldRemember },
    state: { errorMessage: errorKey ? t(errorKey) : '', isSubmitting },
    handleSubmit,
  };
}