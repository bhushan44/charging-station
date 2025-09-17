// src/logger/logger.service.ts
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { initLogger } from 'aol-logger';

@Injectable()
export class LoggerService {
  public logger;
  public auditLogger;

  constructor(private configService: ConfigService) {
    const minLogLevel = this.configService.get<string>('MIN_LOG_LEVEL')!;
    const { logger, auditLogger } = initLogger('bx-be-nestjs', minLogLevel);
    this.logger = logger;
    this.auditLogger = auditLogger;
  }
}
