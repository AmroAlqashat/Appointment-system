import { Transform, Type } from 'class-transformer';
import { BusinessCategory } from '@prisma/client';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class SearchBusinessesDto {
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Search must be a valid string.' })
  @MaxLength(100, { message: 'Search cannot exceed 100 characters.' })
  search?: string;

  @IsOptional()
  @IsEnum(BusinessCategory, { message: 'Business category is not valid.' })
  category?: BusinessCategory;

  @IsOptional()
  @Type(() => Number)
  @Min(1, { message: 'Page must be at least 1.' })
  @IsInt({ message: 'Page must be a whole number.' })
  page?: number;
}
