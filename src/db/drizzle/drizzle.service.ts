import { Injectable } from '@nestjs/common';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DrizzleService {
  private readonly drizzleClient: NodePgDatabase;

  constructor(private readonly configService: ConfigService) {
    // const pool = new Pool({
    //   connectionString: this.configService.get<string>('DATABASE_URL'), // ensure it's in your .env
    // });

    this.drizzleClient = drizzle(
      this.configService.get<string>('DATABASE_URL')!,
    );
  }

  getDrizzleClient() {
    return this.drizzleClient;
  }
}
