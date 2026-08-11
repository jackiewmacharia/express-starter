import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../errors/http-error';

interface ErrorBody {
  statusCode: number;
  timestamp: string;
  path: string;
  message: string | string[];
}

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new HttpError(404, `Cannot ${req.method} ${req.originalUrl}`));
}

/**
 * Error-handling middleware (4-arg signature)
 * normalizes every thrown error into one JSON envelope.
 */
export function errorHandler(
  exception: unknown,
  request: Request,
  response: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  const status = getStatus(exception);
  const message = getMessage(exception);

  const body: ErrorBody = {
    statusCode: status,
    timestamp: new Date().toISOString(),
    path: request.originalUrl,
    message,
  };

  response.status(status).json(body);
}

function getStatus(exception: unknown): number {
  if (exception instanceof HttpError) {
    return exception.status;
  }
  return 500;
}

function getMessage(exception: unknown): string | string[] {
  if (exception instanceof HttpError) {
    return exception.message;
  }
  return 'Internal server error';
}
