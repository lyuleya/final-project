import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { AppError } from '../errors/app-error.js';

export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction,
) {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      message: error.message,
    });

    return;
  }

  console.error('Unhandled error:', error);

  response.status(500).json({
    message: 'Internal server error',
    ...(env.nodeEnv === 'development' && {
      error: error instanceof Error ? error.message : 'Unknown server error',
    }),
  });
}