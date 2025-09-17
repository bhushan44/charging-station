import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { SupabaseModule } from 'src/db/supabase/supabase.module';
import { DrizzleModule } from 'src/db/drizzle/drizzle.module';
import { UserRepository } from './user.repository';

@Module({
  imports: [SupabaseModule, DrizzleModule],
  controllers: [UserController],
  providers: [UserService, UserRepository],
})
export class UserModule {}
