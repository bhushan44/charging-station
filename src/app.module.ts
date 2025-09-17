import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { JwtModule } from '@nestjs/jwt';
import * as dotenv from 'dotenv';
import { AuthGuard, LoggerModule, LoggingInterceptor } from '@/_shared';

dotenv.config(); // Load .env

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // makes env variables available everywhere
    }),
    JwtModule.register({
      global: true,
      secret: process.env.SUPABASE_JWT_SECRET!,
    }),
    LoggerModule, // LoggerModule for logging
    UserModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: 'APP_GUARD',
      useClass: AuthGuard, // protecting api routes globally - https://docs.nestjs.com/security/authentication#enable-authentication-globally
    },
    {
      provide: 'APP_INTERCEPTOR',
      useClass: LoggingInterceptor, // LoggingInterceptor for logging requests and responses globally
    },
  ],
})
export class AppModule {}

// export class AppModule implements NestModule {
//   configure(consumer: MiddlewareConsumer) {
//     consumer
//       .apply(CommonOriginMiddleware)
//       .forRoutes('*'); //  restrict for all routes
//   }
// }
