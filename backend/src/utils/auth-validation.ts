import { BadRequestError } from '../errors/http-errors.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MIN_NAME_LENGTH = 2;
const SUPPORTED_LANGUAGES = ['uk', 'en'] as const;

const NICKNAME_REGEX = /^[a-z0-9_]{3,30}$/;

export function normalizeNickname(nickname: string): string {
  return nickname.trim().toLowerCase();
}

export function validateNicknameOrThrow(nickname: string): void {
  if (!NICKNAME_REGEX.test(nickname)) {
    throw new BadRequestError(
      'Nickname must be 3-30 characters long and contain only lowercase letters, numbers, and underscores',
    );
  }
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizePassword(password: string): string {
  return password.trim();
}

export function normalizeName(name: string): string {
  return name.trim();
}

export function validateEmailOrThrow(email: string): void {
  if (!EMAIL_REGEX.test(email)) {
    throw new BadRequestError('Invalid email format');
  }
}

export function validatePasswordOrThrow(password: string): void {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new BadRequestError('Password must be at least 8 characters long');
  }
}

export function validateNameOrThrow(name: string): void {
  if (name.length < MIN_NAME_LENGTH) {
    throw new BadRequestError('Name must be at least 2 characters long');
  }
}

export function validatePreferredLanguageOrThrow(language: string): void {
  if (!SUPPORTED_LANGUAGES.includes(language as (typeof SUPPORTED_LANGUAGES)[number])) {
    throw new BadRequestError('Invalid preferred language');
  }
}