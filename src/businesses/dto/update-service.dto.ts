import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';

// ValidateIf instead of IsOptional so null is rejected (422) instead of reaching Prisma (500).
export class UpdateServiceDto {
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Name must be a valid string.' })
  @MaxLength(200, { message: 'Name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'Name must be at least 2 characters long.' })
  @IsNotEmpty({ message: 'Name is required.' })
  name?: string;

  // Nullable column, so null is allowed here and clears it.
  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Description must be a valid string.' })
  @MaxLength(500, { message: 'Description cannot exceed 500 characters.' })
  description?: string | null;

  @ValidateIf((_, value) => value !== undefined)
  @IsInt({ message: 'Duration must be a whole number of minutes.' })
  @Min(5, { message: 'Duration must be at least 5 minutes.' })
  @Max(480, { message: 'Duration cannot exceed 480 minutes.' })
  @IsNotEmpty({ message: 'Duration is required.' })
  durationMinutes?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a number with up to 2 decimals.' },
  )
  @Min(0, { message: 'Price cannot be negative.' })
  @Max(99999999.99, { message: 'Price is too large.' })
  @IsNotEmpty({ message: 'Price is required.' })
  price?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean({ message: 'isActive must be true or false.' })
  @IsNotEmpty({ message: 'isActive is required.' })
  isActive?: boolean;
}
