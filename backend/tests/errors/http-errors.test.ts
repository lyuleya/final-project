import { describe, expect, it } from 'vitest';
import { AppError } from '../../src/errors/app-error.js';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError, UnauthorizedError } from '../../src/errors/http-errors.js';

describe('HTTP errors', () => {
  it('creates base app errors with status code and name', () => {
    const error = new AppError('Custom error', 418);

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('AppError');
    expect(error.message).toBe('Custom error');
    expect(error.statusCode).toBe(418);
  });

  it.each([
    [new BadRequestError(), 400, 'Bad request'],
    [new UnauthorizedError(), 401, 'Unauthorized'],
    [new ForbiddenError(), 403, 'Forbidden'],
    [new NotFoundError(), 404, 'Not found'],
    [new ConflictError(), 409, 'Conflict'],
  ] as const)('maps %s to the expected HTTP status', (error, statusCode, message) => {
    expect(error).toBeInstanceOf(AppError);
    expect(error.statusCode).toBe(statusCode);
    expect(error.message).toBe(message);
  });
});
