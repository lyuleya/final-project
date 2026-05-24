import type { TranslationKey } from '../../../shared/i18n/i18n.types';

const ERROR_MAP: Array<[string, TranslationKey]> = [
  ['user with this email already exists', 'userEmailExists'],
  ['user with this nickname already exists', 'userNicknameExists'],
  ['invalid email or password', 'invalidCredentials'],
  ['password must be at least 8 characters long', 'validationPasswordMin'],
  ['invalid email', 'validationInvalidEmail'],
  ['reset token is invalid or expired', 'invalidResetToken'],
  ['new password must be different from current', 'samePasswordError'],
];

export function mapAuthErrorKey(
  error: unknown,
  fallbackKey: TranslationKey,
): TranslationKey {
  if (!(error instanceof Error)) {
    return fallbackKey;
  }

  const message = error.message.toLowerCase();
  const match = ERROR_MAP.find(([substring]) => message.includes(substring));

  return match ? match[1] : fallbackKey;
}