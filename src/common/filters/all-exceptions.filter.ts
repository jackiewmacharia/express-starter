import type { NextFunction, Request, Response } from 'express';

interface ErrorBody {
  statusCode: number;
  timestamp: string;
  path: string;
  message: string | string[];
}

export class HttpException extends Error {
  constructor(
    public readonly status: number,
    message: string | string[],
  ) {
    super(Array.isArray(message) ? message.join(', ') : message);
  }
}

export function notFoundHandler(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  next(new HttpException(404, `Cannot ${req.method} ${req.originalUrl}`));
}

export function allExceptionsFilter(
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
  if (exception instanceof HttpException) {
    return exception.status;
  }
  return 500;
}

function getMessage(exception: unknown): string | string[] {
  if (exception instanceof HttpException) {
    return exception.message;
  }
  return 'Internal server error';
}
