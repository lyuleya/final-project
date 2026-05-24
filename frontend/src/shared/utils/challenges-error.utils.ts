import type { TranslationKey } from '../../shared/i18n/i18n.types';

const CHALLENGE_ERROR_MAP: Array<[string, TranslationKey]> = [
  ['cannot challenge yourself', 'challengeErrorSelf'],
  ['only challenge your friends', 'challengeErrorNotFriend'],
  ['template not found', 'challengeErrorTemplateNotFound'],
  ['active challenge with this template already', 'challengeErrorAlreadyExists'],
  ['no longer pending', 'challengeErrorNotPending'],
  ['only the opponent can respond', 'challengeErrorNotOpponent'],
  ['duel not found', 'challengeErrorDuelNotFound'],
  ['moves_target is required', 'challengeErrorMovesRequired'],
  ['duration_days must be between', 'challengeErrorDuration'],
];

export function mapChallengeErrorKey(
  error: unknown,
  fallbackKey: TranslationKey,
): TranslationKey {
  if (!(error instanceof Error)) return fallbackKey;

  const message = error.message.toLowerCase();
  const match = CHALLENGE_ERROR_MAP.find(([substring]) =>
    message.includes(substring),
  );

  return match ? match[1] : fallbackKey;
}