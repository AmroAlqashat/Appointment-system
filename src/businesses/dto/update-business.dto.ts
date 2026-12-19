import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import { BusinessCategory } from '../../generated/prisma/client';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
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
export class UpdateBusinessDto {
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Owner first name must be a valid string.' })
  @MaxLength(200, { message: 'Owner first name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Owner first name must be at least 2 characters long.',
  })
  @IsNotEmpty({ message: 'Owner first name is required.' })
  ownerFirstName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Owner last name must be a valid string.' })
  @MaxLength(200, { message: 'Owner last name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Owner last name must be at least 2 characters long.',
  })
  @IsNotEmpty({ message: 'Owner last name is required.' })
  ownerLastName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Business name must be a valid string.' })
  @MaxLength(200, { message: 'Business name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Business name must be at least 2 characters long.',
  })
  @IsNotEmpty({ message: 'Business name is required.' })
  businessName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(BusinessCategory, { message: 'Business category is not valid.' })
  @IsNotEmpty({ message: 'Business category is required.' })
  businessCategory?: BusinessCategory;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Address must be a valid string.' })
  @MaxLength(200, { message: 'Address cannot exceed 200 characters.' })
  @MinLength(5, { message: 'Address must be at least 5 characters long.' })
  @IsNotEmpty({ message: 'Address is required.' })
  address?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString({ message: 'Description must be a valid string.' })
  @MaxLength(200, { message: 'Description cannot exceed 200 characters.' })
  @MinLength(10, {
    message: 'Description must be at least 10 characters long.',
  })
  @IsNotEmpty({ message: 'Description is required.' })
  description?: string;

  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsPhoneNumber(undefined, {
    message: 'Phone must be in international format, e.g. +962791234567.',
  })
  @IsNotEmpty({ message: 'Phone is required.' })
  phone?: string;

  // Nullable column, so null is allowed here and clears it.
  @IsOptional()
  @Transform(trim)
  @IsPhoneNumber(undefined, {
    message:
      'Secondary phone must be in international format, e.g. +962791234567.',
  })
  secondaryPhone?: string | null;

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

  @ValidateIf((dto: UpdateBusinessDto) => dto.password !== undefined)
  @IsString({ message: 'Confirm password must be a valid string.' })
  @Validate(PasswordsMatch, { message: 'Passwords do not match.' })
  @IsNotEmpty({ message: 'Confirm password is required.' })
  confirmPassword?: string;

  // Required only when changing email or password.
  @ValidateIf(
    (dto: UpdateBusinessDto) =>
      dto.email !== undefined || dto.password !== undefined,
  )
  @IsString({ message: 'Current password must be a valid string.' })
  @IsNotEmpty({ message: 'Current password is required.' })
  currentPassword?: string;
}
