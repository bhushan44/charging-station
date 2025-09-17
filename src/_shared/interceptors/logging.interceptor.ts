import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { LoggerService } from '../logger';
import { Response } from 'express';
import { RequestWithUser } from '../interfaces';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private loggerService: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req: RequestWithUser = context.switchToHttp().getRequest();
    const res: Response = context.switchToHttp().getResponse();

    const { method, query, params, user, url, body } = req;

    const userId = user?.id || 'Anonymous';

    const startTime = Date.now();

    const { logger } = this.loggerService;

    logger.info(`Serving the request: ${method} ${url} [User: ${userId}]`);

    this.logRequestData(method, { body, query, params });

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const statusCode = res.statusCode;

        logger.info(
          `The request execution is completed: ${method} ${url} [Status: ${statusCode}] [Duration: ${duration}ms]`,
        );
      }),
    );
  }

  private logRequestData(
    method: string,
    data: { body: unknown; query: unknown; params: unknown },
  ): void {
    const { body, query, params } = data;

    const { logger } = this.loggerService;

    const shouldLog = (value: unknown) =>
      value && Object.keys(value).length > 0;

    if (['GET', 'DELETE'].includes(method)) {
      if (shouldLog(query)) logger.debug('Query', { query });
      if (shouldLog(params)) logger.debug('Params', { params });
    } else if (['POST', 'PUT', 'PATCH'].includes(method)) {
      if (shouldLog(body)) logger.debug('Body', { body });
      if (shouldLog(params)) logger.debug('Params', { params });
    }
  }
}
