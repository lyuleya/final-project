import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Request, Response } from 'express';
import { AppError } from '../../src/errors/app-error.js';
import { UnauthorizedError } from '../../src/errors/http-errors.js';
import { errorHandler } from '../../src/middlewares/error-handler.middleware.js';
import { notFoundHandler } from '../../src/middlewares/not-found.middleware.js';
import { requireAuth } from '../../src/middlewares/require-auth.middleware.js';

type AuthenticatedTestRequest = Request & { userId?: number };

const mocks = vi.hoisted(() => ({
  verifyAccessToken: vi.fn(),
}));

vi.mock('../../src/utils/auth-token.js', () => ({
  verifyAccessToken: mocks.verifyAccessToken,
}));

function createResponse() {
  const response = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response & { status: ReturnType<typeof vi.fn>; json: ReturnType<typeof vi.fn> };

  return response;
}

describe('middlewares', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns a 404 JSON response for unknown routes', () => {
    const response = createResponse();

    notFoundHandler({} as Request, response);

    expect(response.status).toHaveBeenCalledWith(404);
    expect(response.json).toHaveBeenCalledWith({ message: 'Route not found' });
  });

  it('handles AppError instances with their status code', () => {
    const response = createResponse();

    errorHandler(new AppError('Validation failed', 422), {} as Request, response, vi.fn());

    expect(response.status).toHaveBeenCalledWith(422);
    expect(response.json).toHaveBeenCalledWith({ message: 'Validation failed' });
  });

  it('handles unexpected errors as internal server errors', () => {
    const response = createResponse();
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    errorHandler(new Error('Database failed'), {} as Request, response, vi.fn());

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'Internal server error' }),
    );
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('adds userId to the request when a bearer token is valid', () => {
    const request = { headers: { authorization: 'Bearer valid-token' } } as AuthenticatedTestRequest;
    const next = vi.fn();
    mocks.verifyAccessToken.mockReturnValue({ userId: 42 });

    requireAuth(request, createResponse(), next);

    expect(mocks.verifyAccessToken).toHaveBeenCalledWith('valid-token');
    expect(request.userId).toBe(42);
    expect(next).toHaveBeenCalledWith();
  });

  it('passes UnauthorizedError when authorization header is missing or malformed', () => {
    const next = vi.fn();

    requireAuth({ headers: {} } as Request, createResponse(), next);
    requireAuth({ headers: { authorization: 'Token value' } } as Request, createResponse(), next);

    expect(next).toHaveBeenNthCalledWith(1, expect.any(UnauthorizedError));
    expect(next).toHaveBeenNthCalledWith(2, expect.any(UnauthorizedError));
  });

  it('wraps token verification failures into UnauthorizedError', () => {
    const next = vi.fn();
    mocks.verifyAccessToken.mockImplementation(() => {
      throw new Error('jwt expired');
    });

    requireAuth({ headers: { authorization: 'Bearer expired-token' } } as Request, createResponse(), next);

    expect(next).toHaveBeenCalledWith(expect.any(UnauthorizedError));
    expect(next.mock.calls[0]?.[0].message).toBe('Invalid or expired token');
  });
});
