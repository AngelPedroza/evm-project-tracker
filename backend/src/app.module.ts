import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { envSchema, type Env } from './config/env.js';
import { ProjectsModule } from './projects/projects.module.js';

// Fail fast: if MongoDB does not answer at startup, the app logs the error and
// exits instead of retrying for minutes without opening its port.
const CONNECTION_ATTEMPTS = 1;
// How long a connection or a query waits for a reachable MongoDB server. The
// driver's default is 30 s.
const SERVER_SELECTION_TIMEOUT_MS = 5_000;

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validationSchema: envSchema }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        uri: config.get('MONGODB_URI', { infer: true }),
        retryAttempts: CONNECTION_ATTEMPTS,
        serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS,
      }),
    }),
    ProjectsModule,
  ],
})
export class AppModule {}
