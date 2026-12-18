import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateServiceDto {
  @Transform(trim)
  @IsString({ message: 'Name must be a valid string.' })
  @MaxLength(200, { message: 'Name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'Name must be at least 2 characters long.' })
  name!: string;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Description must be a valid string.' })
  @MaxLength(500, { message: 'Description cannot exceed 500 characters.' })
  description?: string;

  @IsInt({ message: 'Duration must be a whole number of minutes.' })
  @Min(5, { message: 'Duration must be at least 5 minutes.' })
  @Max(480, { message: 'Duration cannot exceed 480 minutes.' })
  durationMinutes!: number;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a number with up to 2 decimals.' },
  )
  @Min(0, { message: 'Price cannot be negative.' })
  @Max(99999999.99, { message: 'Price is too large.' })
  price!: number;
}
