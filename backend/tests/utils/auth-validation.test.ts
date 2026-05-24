import { describe, expect, it } from 'vitest';
import { BadRequestError } from '../../src/errors/http-errors.js';
import {
  normalizeEmail,
  normalizeName,
  normalizeNickname,
  normalizePassword,
  validateEmailOrThrow,
  validateNameOrThrow,
  validateNicknameOrThrow,
  validatePasswordOrThrow,
  validatePreferredLanguageOrThrow,
} from '../../src/utils/auth-validation.js';

describe('auth validation utils', () => {
  it('normalizes user input before validation or persistence', () => {
    expect(normalizeEmail('  LIUDMYLA@EXAMPLE.COM  ')).toBe('liudmyla@example.com');
    expect(normalizePassword('  password123  ')).toBe('password123');
    expect(normalizeName('  Людмила  ')).toBe('Людмила');
    expect(normalizeNickname('  LIUDMYLA_2026  ')).toBe('liudmyla_2026');
  });

  it('accepts valid email, password, name, nickname and supported language', () => {
    expect(() => validateEmailOrThrow('liudmyla@example.com')).not.toThrow();
    expect(() => validatePasswordOrThrow('password123')).not.toThrow();
    expect(() => validateNameOrThrow('Людмила')).not.toThrow();
    expect(() => validateNicknameOrThrow('liudmyla_2026')).not.toThrow();
    expect(() => validatePreferredLanguageOrThrow('uk')).not.toThrow();
    expect(() => validatePreferredLanguageOrThrow('en')).not.toThrow();
  });

  it.each([
    () => validateEmailOrThrow('invalid-email'),
    () => validatePasswordOrThrow('short'),
    () => validateNameOrThrow('L'),
    () => validateNicknameOrThrow('Li'),
    () => validateNicknameOrThrow('людмила'),
    () => validatePreferredLanguageOrThrow('de'),
  ])('throws BadRequestError for invalid values', (action) => {
    expect(action).toThrow(BadRequestError);
  });
});
