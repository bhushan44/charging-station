import { SetMetadata } from '@nestjs/common';
import { IS_PUBLIC_KEY } from '@/_shared';

export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
