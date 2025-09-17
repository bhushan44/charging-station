import { Module } from '@nestjs/common';
import { DrizzleModule } from '../db/drizzle/drizzle.module';
import { SupabaseModule } from '../db/supabase/supabase.module';

@Module({
  imports: [DrizzleModule, SupabaseModule],
  exports: [DrizzleModule, SupabaseModule],
})
export class DatabaseModule {}
