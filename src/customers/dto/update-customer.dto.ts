import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
  Validate,
  ValidateIf,
} from 'class-validator';
import { PasswordsMatch } from '../../common/dto/password.dto';

// ValidateIf instead of IsOptional so null is rejected (422) instead of reaching Prisma (500).
export class UpdateCustomerDto {
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'First name must be a valid string.' })
  @MaxLength(200, { message: 'First name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'First name must be at least 2 characters long.' })
  @IsNotEmpty({ message: 'First name is required.' })
  firstName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Last name must be a valid string.' })
  @MaxLength(200, { message: 'Last name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'Last name must be at least 2 characters long.' })
  @IsNotEmpty({ message: 'Last name is required.' })
  lastName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsPhoneNumber(undefined, {
    message: 'Phone must be in international format, e.g. +962791234567.',
  })
  @IsNotEmpty({ message: 'Phone is required.' })
  phone?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsEmail({}, { message: 'Email must be a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  email?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsStrongPassword(
    { minLength: 8, minUppercase: 1, minNumbers: 1, minSymbols: 1 },
    {
      message:
        'Password must be at least 8 characters and include 1 uppercase letter, 1 number, and 1 symbol.',
    },
  )
  @MaxLength(128, { message: 'Password cannot exceed 128 characters.' })
  @IsNotEmpty({ message: 'Password is required.' })
  password?: string;

  @ValidateIf((dto: UpdateCustomerDto) => dto.password !== undefined)
  @IsString({ message: 'Confirm password must be a valid string.' })
  @Validate(PasswordsMatch, { message: 'Passwords do not match.' })
  @IsNotEmpty({ message: 'Confirm password is required.' })
  confirmPassword?: string;

  // Required only when changing email or password.
  @ValidateIf(
    (dto: UpdateCustomerDto) =>
      dto.email !== undefined || dto.password !== undefined,
  )
  @IsString({ message: 'Current password must be a valid string.' })
  @IsNotEmpty({ message: 'Current password is required.' })
  currentPassword?: string;
}
