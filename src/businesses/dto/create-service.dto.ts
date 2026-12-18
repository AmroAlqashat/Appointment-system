import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateServiceDto {
  @Transform(trim)
  @IsString({ message: 'Name must be a valid string.' })
  @MaxLength(200, { message: 'Name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'Name must be at least 2 characters long.' })
  @IsNotEmpty({ message: 'Name is required.' })
  name!: string;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Description must be a valid string.' })
  @MaxLength(500, { message: 'Description cannot exceed 500 characters.' })
  description?: string;

  @IsInt({ message: 'Duration must be a whole number of minutes.' })
  @Min(5, { message: 'Duration must be at least 5 minutes.' })
  @Max(480, { message: 'Duration cannot exceed 480 minutes.' })
  @IsNotEmpty({ message: 'Duration is required.' })
  durationMinutes!: number;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a number with up to 2 decimals.' },
  )
  @Min(0, { message: 'Price cannot be negative.' })
  @Max(99999999.99, { message: 'Price is too large.' })
  @IsNotEmpty({ message: 'Price is required.' })
  price!: number;
}
