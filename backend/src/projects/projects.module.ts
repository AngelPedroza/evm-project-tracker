import { Module } from '@nestjs/common';
import { httpProviders } from './infrastructure/http/http.providers.js';

@Module({ providers: [...httpProviders] })
export class ProjectsModule {}
