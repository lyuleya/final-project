import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import { useI18n } from '../../../shared/i18n/useI18n';
import { mapAuthErrorKey } from '../utils/auth-error.utils';
import { normalizeFormFields } from '../utils/normalizeFormFields';
import { isValidEmail, isValidNickname } from '../../../shared/utils/validation.utils';
import type { SupportedLanguage } from '../types/auth.types';
import type { TranslationKey } from '../../../shared/i18n/i18n.types';

export function useRegisterForm() {
  const { register } = useAuth();
  const { t, language } = useI18n();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<SupportedLanguage>(language);
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);
  const [errorKey, setErrorKey] = useState<TranslationKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const {
      name: normalizedName,
      nickname: normalizedNickname,
      email: normalizedEmail,
      password: normalizedPassword,
    } = normalizeFormFields({ name, nickname, email, password });

    if (!normalizedName || !normalizedNickname || !normalizedEmail || !normalizedPassword) {
      setErrorKey('validationRequired');
      return;
    }

    if (!isValidNickname(normalizedNickname)) {
      setErrorKey(
        normalizedNickname.length < 3
          ? 'validationNicknameMin'
          : 'validationNicknameFormat',
      );
      return;
    }

    if (normalizedName.length < 2) {
      setErrorKey('validationNameMin');
      return;
    }


    if (!isValidEmail(normalizedEmail)) {
      setErrorKey('validationInvalidEmail');
      return;
    }

    if (normalizedPassword.length < 8) {
      setErrorKey('validationPasswordMin');
      return;
    }

    if (normalizedPassword !== confirmPassword.trim()) {
      setErrorKey('passwordsDoNotMatch');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorKey(null);

      await register({
        name: normalizedName,
        nickname: normalizedNickname,
        email: normalizedEmail,
        password,
        preferred_language: preferredLanguage,
      });

      navigate('/');
    } catch (error) {
      setErrorKey(mapAuthErrorKey(error, 'registerFailed'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    fields: { name, nickname, email, password, preferredLanguage, isTermsAccepted, confirmPassword },
    setters: { setName, setNickname, setEmail, setPassword, setPreferredLanguage, setIsTermsAccepted, setConfirmPassword },
    state: { errorMessage: errorKey ? t(errorKey) : '', isSubmitting },
    handleSubmit,
  };
}