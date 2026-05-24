import type { NextFunction, Request, Response } from 'express';
import { UnauthorizedError } from '../errors/http-errors.js';
import { verifyAccessToken } from '../utils/auth-token.js';

function extractBearerToken(authorizationHeader?: string): string {
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Unauthorized');
  }

  return authorizationHeader.replace('Bearer ', '').trim();
}

export function requireAuth(
  request: Request,
  _response: Response,
  next: NextFunction,
) {
  try {
    const token = extractBearerToken(request.headers.authorization);
    const decoded = verifyAccessToken(token);

    request.userId = decoded.userId;

    next();
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      next(error);

      return;
    }

    next(new UnauthorizedError('Invalid or expired token'));
  }
}