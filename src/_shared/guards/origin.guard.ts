import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ALLOWED_ORIGINS_ENV_KEY } from '@/_shared';

/**
 * Guard to restrict access based on request origin.
 * Uses metadata to determine which environment variable key holds allowed origins.
 */
@Injectable()
export class OriginGuard implements CanActivate {
  constructor(
    private reflector: Reflector, // Used to retrieve custom metadata set on handlers/classes
    private configService: ConfigService, // Used to access environment variables
  ) {}

  /**
   * Checks if the request's origin is in the list of allowed origins.
   */
  canActivate(context: ExecutionContext): boolean {
    // Get the environment variable key from metadata set BY the decorator
    const envKey =
      this.reflector.get<string>(
        ALLOWED_ORIGINS_ENV_KEY,
        context.getHandler(), // Check method-level metadata first
      ) ??
      this.reflector.get<string>(ALLOWED_ORIGINS_ENV_KEY, context.getClass()); // Then class-level

    if (!envKey) return true; // If no metadata is found, skip origin check

    // Read the allowed origins from the corresponding env variable
    const allowedOrigins =
      this.configService
        .get<string>(envKey) // Get the comma-separated origins
        ?.split(',') // Split them into an array
        .map((o) => o.trim()) ?? []; // Trim whitespace from each origin

    // Extract the `Origin` header from the HTTP request
    const request = context.switchToHttp().getRequest();
    const origin = request.headers.origin;

    // If an origin is present and not in the allowed list, deny access
    if (origin && !allowedOrigins.includes(origin)) {
      throw new ForbiddenException(
        `Origin not allowed for ${envKey}: ${origin}`,
      );
    }

    // Allow request to proceed if origin is valid or not set
    return true;
  }
}
