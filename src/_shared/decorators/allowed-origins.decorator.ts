import { SetMetadata } from '@nestjs/common';
import { ALLOWED_ORIGINS_ENV_KEY, AllowedOriginKey } from '@/_shared';

/**
 * Custom decorator to specify which environment variable key
 * contains the allowed origins for a specific route or controller.
 *
 * This metadata will be used by the `OriginGuard` to validate the request's origin.
 *
 * @param originKey - The environment variable key (e.g., 'CORS, CORS_RX')
 *                   that holds a comma-separated list of allowed origins.
 * @returns A metadata decorator to be used on route handlers or controllers.
 */
export const AllowedOriginsKey = (originKey: AllowedOriginKey) =>
  SetMetadata(ALLOWED_ORIGINS_ENV_KEY, originKey);
