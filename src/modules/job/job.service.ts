import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateJobDto } from './dto/createjob.dto';
import { UpdateJobDto } from './dto/updatejob.dto';

@Injectable()
export class JobService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateJobDto) {
    return this.prisma.job.create({ data });
  }

  //this is the Read
  async findAll() {
    return this.prisma.job.findMany();
  }

  async findOne(id: number) {
    return this.prisma.job.findUnique({ where: { id } });
  }

  async update(id: number, data: UpdateJobDto) {
    return this.prisma.job.update({ where: { id }, data });
  }

  async remove(id: number) {
    return this.prisma.job.delete({ where: { id } });
  }
}
