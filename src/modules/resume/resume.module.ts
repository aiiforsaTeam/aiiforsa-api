import { Module } from '@nestjs/common';
import { ResumeService } from './resume.service';
import { ResumeController } from './resume.controller';
import { GradioService } from './gradio.service';
import { PrismaModule } from '../../database/prisma.module';

/**
 * Resume Module - Complete resume builder with AI features
 * Features:
 * - Resume CRUD operations
 * - File upload/download
 * - AI parsing (Gemini & Qwen)
 * - AI review & ATS scoring
 * - AI rewriting & suggestions
 * - Career advisor with personalized guidance
 */
@Module({
  imports: [PrismaModule],
  controllers: [ResumeController],
  providers: [ResumeService, GradioService],
  exports: [ResumeService, GradioService],
})
export class ResumeModule {}
