import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Role, Roles } from '../../common/decorators/roles.decorator';
import { AdzunaService } from './adzuna.service';
import { CreateJobDto } from './dto/createjob.dto';
import { UpdateJobDto } from './dto/updatejob.dto';
import { JobService } from './job.service';

@ApiTags('jobs')
@ApiBearerAuth('access-token')
@Controller('jobs')
export class JobController {
  constructor(
    private jobService0: JobService,
    private adzunaService: AdzunaService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new job' })
  @ApiResponse({ status: 201, description: 'Job created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(@Body() createJobDto: CreateJobDto) {
    return this.jobService0.create(createJobDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all jobs' })
  @ApiResponse({ status: 200, description: 'List of jobs' })
  findAll() {
    return this.jobService0.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get job by ID' })
  @ApiParam({ name: 'id', description: 'Job ID' })
  @ApiResponse({ status: 200, description: 'Job details' })
  @ApiResponse({ status: 404, description: 'Job not found' })
  findOne(@Param('id') id: string) {
    return this.jobService0.findOne(Number(id));
  }

  @Patch(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update job (Admin only)' })
  @ApiParam({ name: 'id', description: 'Job ID' })
  @ApiResponse({ status: 200, description: 'Job updated successfully' })
  @ApiResponse({ status: 404, description: 'Job not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  update(@Param('id') id: string, @Body() updateJobDto: UpdateJobDto) {
    return this.jobService0.update(Number(id), updateJobDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete job (Admin only)' })
  @ApiParam({ name: 'id', description: 'Job ID' })
  @ApiResponse({ status: 200, description: 'Job deleted successfully' })
  @ApiResponse({ status: 404, description: 'Job not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  remove(@Param('id') id: string) {
    return this.jobService0.remove(Number(id));
  }

  @Post('sync-adzuna')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Sync jobs from Adzuna API (Admin only)' })
  @ApiResponse({ status: 200, description: 'Jobs synced successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin only' })
  syncAdzunaJobs(
    @Body() params?: { what?: string; where?: string; maxResults?: number },
  ) {
    return this.adzunaService.fetchAndStoreJobs(params || {});
  }
}
