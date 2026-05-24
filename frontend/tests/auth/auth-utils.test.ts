import { describe, expect, it } from 'vitest';
import { mapAuthErrorKey } from '../../src/features/auth/utils/auth-error.utils';
import { normalizeFormFields } from '../../src/features/auth/utils/normalizeFormFields';

const fallbackKey = 'error' as const;

describe('auth utils', () => {
  it('normalizes form fields by trimming all string values', () => {
    expect(
      normalizeFormFields({
        email: '  lumi@example.com ',
        password: ' secret ',
        nickname: ' lumi ',
      }),
    ).toEqual({ email: 'lumi@example.com', password: 'secret', nickname: 'lumi' });
  });

  it.each([
    ['User with this email already exists', 'userEmailExists'],
    ['User with this nickname already exists', 'userNicknameExists'],
    ['Invalid email or password', 'invalidCredentials'],
    ['Password must be at least 8 characters long', 'validationPasswordMin'],
    ['Invalid email', 'validationInvalidEmail'],
    ['Reset token is invalid or expired', 'invalidResetToken'],
    ['New password must be different from current', 'samePasswordError'],
  ] as const)('maps "%s" to %s', (message, expectedKey) => {
    expect(mapAuthErrorKey(new Error(message), fallbackKey)).toBe(expectedKey);
  });

  it('returns fallback for unknown and non-error values', () => {
    expect(mapAuthErrorKey(new Error('Unexpected server error'), fallbackKey)).toBe(fallbackKey);
    expect(mapAuthErrorKey('Unexpected server error', fallbackKey)).toBe(fallbackKey);
  });
});
