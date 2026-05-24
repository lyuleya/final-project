import { BadRequestError } from '../errors/http-errors.js';

function normalizeToSingleString(
  value: unknown,
  fieldName: string,
): string {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'number') {
    return String(value);
  }

  throw new BadRequestError(`Invalid ${fieldName}`);
}

export function parseIdOrThrow(value: unknown, fieldName: string): number {
  const normalizedValue = normalizeToSingleString(value, fieldName);
  const parsedId = Number(normalizedValue);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new BadRequestError(`Invalid ${fieldName}`);
  }

  return parsedId;
}