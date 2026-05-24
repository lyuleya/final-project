import { describe, expect, it } from 'vitest';
import { BadRequestError } from '../../src/errors/http-errors.js';
import { parseIdOrThrow } from '../../src/utils/parse-id.js';

describe('parseIdOrThrow', () => {
  it('parses positive integer strings and numbers', () => {
    expect(parseIdOrThrow('12', 'danceId')).toBe(12);
    expect(parseIdOrThrow(7, 'movementId')).toBe(7);
  });

  it.each([undefined, null, {}, [], 'abc', '0', '-1', '1.5'])('throws for invalid id value %s', (value) => {
    expect(() => parseIdOrThrow(value, 'id')).toThrow(BadRequestError);
    expect(() => parseIdOrThrow(value, 'id')).toThrow('Invalid id');
  });
});
