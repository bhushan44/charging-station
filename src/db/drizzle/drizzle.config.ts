import { Config } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config(); // Load .env

export default {
  out: './src/db/drizzle/migrations',
  schema: './src/db/drizzle/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  schemaFilter: ['public'],
} as Config;
