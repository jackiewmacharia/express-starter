/**
 * Base error for anything that should be surfaced to the client as a
 * specific HTTP status code + message, instead of a generic 500.
 */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string | string[],
  ) {
    super(Array.isArray(message) ? message.join(', ') : message);
    this.name = 'HttpError';
  }
}
