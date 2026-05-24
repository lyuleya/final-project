import { AppError } from './app-error.js';

export class BadRequestError extends AppError {
  public constructor(message = 'Bad request') {
    super(message, 400);
  }
}

export class UnauthorizedError extends AppError {
  public constructor(message = 'Unauthorized') {
    super(message, 401);
  }
}

export class NotFoundError extends AppError {
  public constructor(message = 'Not found') {
    super(message, 404);
  }
}

export class ConflictError extends AppError {
  public constructor(message = 'Conflict') {
    super(message, 409);
  }
}

export class ForbiddenError extends AppError {
  public constructor(message = 'Forbidden') {
    super(message, 403);
  }
}