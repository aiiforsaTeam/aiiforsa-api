/* eslint-disable */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateJobApplicationDto } from './dto/create-job-application.dto';
import { UpdateJobApplicationDto } from './dto/update-job-application.dto';

@Injectable()
export class JobApplicationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createJobApplicationDto: CreateJobApplicationDto) {
    return this.prisma.jobApplication.create({
      data: createJobApplicationDto,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [applications, total] = await Promise.all([
      this.prisma.jobApplication.findMany({
        skip,
        take: limit,
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { appliedAt: 'desc' },
      }),
      this.prisma.jobApplication.count(),
    ]);

    return {
      data: applications,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(applicationId: string) {
    const jobApplication = await this.prisma.jobApplication.findUnique({
      where: { applicationId },
      include: { user: { select: { id: true, name: true, email: true } } },
    });

    if (!jobApplication) throw new NotFoundException('Job application not found');
    return jobApplication;
  }

  async findByUser(userId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [applications, total] = await Promise.all([
      this.prisma.jobApplication.findMany({
        where: { userId },
        skip,
        take: limit,
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { appliedAt: 'desc' },
      }),
      this.prisma.jobApplication.count({ where: { userId } }),
    ]);

    return {
      data: applications,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findByJob(jobId: number, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [applications, total] = await Promise.all([
      this.prisma.jobApplication.findMany({
        where: { jobId },
        skip,
        take: limit,
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { appliedAt: 'desc' },
      }),
      this.prisma.jobApplication.count({ where: { jobId } }),
    ]);

    return {
      data: applications,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async update(
    applicationId: string,
    updateJobApplicationDto: UpdateJobApplicationDto,
  ) {
    const jobApplication = await this.prisma.jobApplication.findUnique({
      where: { applicationId },
    });

    if (!jobApplication) throw new NotFoundException('Job application not found');

    return this.prisma.jobApplication.update({
      where: { applicationId },
      data: updateJobApplicationDto,
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  async remove(applicationId: string) {
    const jobApplication = await this.prisma.jobApplication.findUnique({
      where: { applicationId },
    });

    if (!jobApplication) throw new NotFoundException('Job application not found');

    await this.prisma.jobApplication.delete({ where: { applicationId } });
    return { message: 'Job application deleted successfully' };
  }

  async getApplicationStats(userId?: string) {
    const where = userId ? { userId } : {};

    const [total, external, internal] = await Promise.all([
      this.prisma.jobApplication.count({ where }),
      this.prisma.jobApplication.count({ where: { ...where, isExternal: true } }),
      this.prisma.jobApplication.count({ where: { ...where, isExternal: false } }),
    ]);

    return { total, external, internal };
  }
}
