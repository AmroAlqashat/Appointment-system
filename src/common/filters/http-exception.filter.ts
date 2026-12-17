import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;
    const body =
      exception instanceof HttpException ? exception.getResponse() : undefined;
    const serverError = status >= 500;

    // Real cause stays in the server log; the client gets a generic message.
    if (serverError) {
      this.logger.error(
        'Request failed',
        exception instanceof Error ? exception.stack : 'Unknown exception',
      );
    }
    if (response.headersSent) return;

    const { message, errors } = serverError
      ? {
          message: 'Something went wrong. Please try again later.',
          errors: undefined,
        }
      : this.getDetails(body);

    response.status(status).json({
      statusCode: status,
      message,
      ...(errors ? { errors } : {}),
    });
  }

  private getDetails(body: unknown): {
    message: string;
    errors?: Record<string, string>;
  } {
    if (typeof body === 'string') return { message: body };
    if (typeof body === 'object' && body !== null) {
      const { message, errors } = body as {
        message?: unknown;
        errors?: Record<string, string>;
      };
      if (typeof message === 'string') return { message, errors };
    }
    return { message: 'Request could not be completed.' };
  }
}
