import {
  IsString,
  IsBoolean,
  IsOptional,
  IsDateString,
  IsNotEmpty,
  IsNumber,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreateJobApplicationDto {
  @ApiProperty({})
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => (value ? parseInt(value) : undefined))
  jobId?: number;

  @ApiProperty({})
  @IsString()
  @IsNotEmpty()
  jobTitle: string;

  @ApiProperty({})
  @IsString()
  @IsNotEmpty()
  companyName: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  cvId?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  coverLetterId?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsDateString()
  appliedAt?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  isExternal?: boolean;
}
