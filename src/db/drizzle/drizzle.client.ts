import { drizzle } from 'drizzle-orm/node-postgres';
import { Client } from 'pg';
import { ConfigService } from '@nestjs/config';

export const createDrizzleClient = async (configService: ConfigService) => {
  const client = new Client({
    connectionString: configService.get<string>('DATABASE_URL'),
  });

  await client.connect();

  const db = drizzle(client);
  return { db, client };
};
