import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response, NextFunction } from 'express';

/**
 * Middleware to check if the request's origin is allowed.
 * This middleware checks the request's origin against a predefined list of allowed origins.
 * If the origin is not allowed, it throws a ForbiddenException.
 * If the origin is allowed, it calls the next middleware in the stack.
 */

@Injectable()
export class CommonOriginMiddleware implements NestMiddleware {
  constructor(private configService: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const allowedOrigins =
      this.configService
        .get<string>('CORS')
        ?.split(',')
        .map((o) => o.trim()) ?? [];

    const origin = req.headers.origin;

    if (origin && !allowedOrigins.includes(origin)) {
      // 🔥 Customize the error response
      res.status(403).json({
        statusCode: 403,
        message: `Origin not allowed: ${origin}`,
      });
      return;
    }

    next();
  }
}
