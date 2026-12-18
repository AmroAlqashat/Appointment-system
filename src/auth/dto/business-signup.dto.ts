import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { BusinessCategory } from '@prisma/client';
import { PasswordDto } from '../../common/dto/password.dto';

export class BusinessSignupDto extends PasswordDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Owner first name must be a valid string.' })
  @MaxLength(200, { message: 'Owner first name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Owner first name must be at least 2 characters long.',
  })
  ownerFirstName!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Owner last name must be a valid string.' })
  @MaxLength(200, { message: 'Owner last name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Owner last name must be at least 2 characters long.',
  })
  ownerLastName!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsEmail({}, { message: 'Email must be a valid email address.' })
  email!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsPhoneNumber(undefined, {
    message: 'Phone must be in international format, e.g. +962791234567.',
  })
  phone!: string;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsPhoneNumber(undefined, {
    message:
      'Secondary phone must be in international format, e.g. +962791234567.',
  })
  secondaryPhone?: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Business name must be a valid string.' })
  @MaxLength(200, { message: 'Business name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Business name must be at least 2 characters long.',
  })
  businessName!: string;

  @IsEnum(BusinessCategory, { message: 'Business category is not valid.' })
  businessCategory!: BusinessCategory;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Address must be a valid string.' })
  @MaxLength(200, { message: 'Address cannot exceed 200 characters.' })
  @MinLength(5, { message: 'Address must be at least 5 characters long.' })
  address!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Description must be a valid string.' })
  @MaxLength(200, { message: 'Description cannot exceed 200 characters.' })
  @MinLength(10, {
    message: 'Description must be at least 10 characters long.',
  })
  description!: string;

  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'Opening time must be in HH:mm format.',
  })
  openingTime!: string;

  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'Closing time must be in HH:mm format.',
  })
  closingTime!: string;
}
