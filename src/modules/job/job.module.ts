import { Module } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { AdzunaService } from './adzuna.service';
import { JobController } from './job.controller';
import { JobService } from './job.service';

@Module({
  controllers: [JobController],
  providers: [JobService, AdzunaService, PrismaService],
})
export class JobModule {}
