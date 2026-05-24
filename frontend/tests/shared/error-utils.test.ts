import { describe, expect, it } from 'vitest';
import { mapChallengeErrorKey } from '../../src/shared/utils/challenges-error.utils';
import { mapProfileErrorKey } from '../../src/shared/utils/profile-error.utils';

const fallbackKey = 'error' as const;

describe('error key mapping utils', () => {
  it.each([
    ['Cannot challenge yourself', 'challengeErrorSelf'],
    ['Only challenge your friends', 'challengeErrorNotFriend'],
    ['Template not found', 'challengeErrorTemplateNotFound'],
    ['Active challenge with this template already exists', 'challengeErrorAlreadyExists'],
    ['Challenge is no longer pending', 'challengeErrorNotPending'],
    ['Only the opponent can respond', 'challengeErrorNotOpponent'],
    ['Duel not found', 'challengeErrorDuelNotFound'],
    ['moves_target is required', 'challengeErrorMovesRequired'],
    ['duration_days must be between 1 and 30', 'challengeErrorDuration'],
  ] as const)('maps challenge error "%s" to %s', (message, expectedKey) => {
    expect(mapChallengeErrorKey(new Error(message), fallbackKey)).toBe(expectedKey);
  });

  it('returns challenge fallback for unknown values', () => {
    expect(mapChallengeErrorKey(new Error('Unknown'), fallbackKey)).toBe(fallbackKey);
    expect(mapChallengeErrorKey(null, fallbackKey)).toBe(fallbackKey);
  });

  it.each([
    ['User with this email already exists', 'userEmailExists'],
    ['User with this nickname already exists', 'userNicknameExists'],
    ['Current password is required', 'currentPasswordRequired'],
    ['Current password is incorrect', 'incorrectCurrentPassword'],
    ['New password must be different', 'samePasswordError'],
    ['Password must be at least 8 characters', 'validationPasswordMin'],
    ['Invalid email format', 'validationInvalidEmail'],
    ['Nickname must be 3-30 characters long', 'validationNicknameFormat'],
  ] as const)('maps profile error "%s" to %s', (message, expectedKey) => {
    expect(mapProfileErrorKey(new Error(message), fallbackKey)).toBe(expectedKey);
  });

  it('returns profile fallback for unknown values', () => {
    expect(mapProfileErrorKey(new Error('Unknown'), fallbackKey)).toBe(fallbackKey);
    expect(mapProfileErrorKey(undefined, fallbackKey)).toBe(fallbackKey);
  });
});
