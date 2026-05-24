import type { TranslationKey } from '../i18n/i18n.types';

const PROFILE_ERROR_MAP: Array<[string, TranslationKey]> = [
  ['user with this email already exists', 'userEmailExists'],
  ['user with this nickname already exists', 'userNicknameExists'],
  ['current password is required', 'currentPasswordRequired'],
  ['current password is incorrect', 'incorrectCurrentPassword'],
  ['new password must be different', 'samePasswordError'],
  ['password must be at least 8 characters', 'validationPasswordMin'],
  ['invalid email format', 'validationInvalidEmail'],
  ['nickname must be', 'validationNicknameFormat'],
];

export function mapProfileErrorKey(
  error: unknown,
  fallbackKey: TranslationKey,
): TranslationKey {
  if (!(error instanceof Error)) {
    return fallbackKey;
  }

  const message = error.message.toLowerCase();
  const match = PROFILE_ERROR_MAP.find(([substring]) =>
    message.includes(substring),
  );

  return match ? match[1] : fallbackKey;
}