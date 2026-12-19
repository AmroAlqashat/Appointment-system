import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { BusinessCategory } from '../../generated/prisma/client';
import { PasswordDto } from '../../common/dto/password.dto';
import { TIME_REGEX } from '../../common/constants/time';

export class BusinessSignupDto extends PasswordDto {
  @Transform(trim)
  @IsString({ message: 'Owner first name must be a valid string.' })
  @MaxLength(200, { message: 'Owner first name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Owner first name must be at least 2 characters long.',
  })
  @IsNotEmpty({ message: 'Owner first name is required.' })
  ownerFirstName!: string;

  @Transform(trim)
  @IsString({ message: 'Owner last name must be a valid string.' })
  @MaxLength(200, { message: 'Owner last name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Owner last name must be at least 2 characters long.',
  })
  @IsNotEmpty({ message: 'Owner last name is required.' })
  ownerLastName!: string;

  @Transform(trim)
  @IsEmail({}, { message: 'Email must be a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  email!: string;

  @Transform(trim)
  @IsPhoneNumber(undefined, {
    message: 'Phone must be in international format, e.g. +962791234567.',
  })
  @IsNotEmpty({ message: 'Phone is required.' })
  phone!: string;

  @IsOptional()
  @Transform(trim)
  @IsPhoneNumber(undefined, {
    message:
      'Secondary phone must be in international format, e.g. +962791234567.',
  })
  secondaryPhone?: string;

  @Transform(trim)
  @IsString({ message: 'Business name must be a valid string.' })
  @MaxLength(200, { message: 'Business name cannot exceed 200 characters.' })
  @MinLength(2, {
    message: 'Business name must be at least 2 characters long.',
  })
  @IsNotEmpty({ message: 'Business name is required.' })
  businessName!: string;

  @IsEnum(BusinessCategory, { message: 'Business category is not valid.' })
  @IsNotEmpty({ message: 'Business category is required.' })
  businessCategory!: BusinessCategory;

  @Transform(trim)
  @IsString({ message: 'Address must be a valid string.' })
  @MaxLength(200, { message: 'Address cannot exceed 200 characters.' })
  @MinLength(5, { message: 'Address must be at least 5 characters long.' })
  @IsNotEmpty({ message: 'Address is required.' })
  address!: string;

  @Transform(trim)
  @IsString({ message: 'Description must be a valid string.' })
  @MaxLength(200, { message: 'Description cannot exceed 200 characters.' })
  @MinLength(10, {
    message: 'Description must be at least 10 characters long.',
  })
  @IsNotEmpty({ message: 'Description is required.' })
  description!: string;

  @Matches(TIME_REGEX, {
    message: 'Opening time must be in HH:mm format.',
  })
  @IsNotEmpty({ message: 'Opening time is required.' })
  openingTime!: string;

  @Matches(TIME_REGEX, {
    message: 'Closing time must be in HH:mm format.',
  })
  @IsNotEmpty({ message: 'Closing time is required.' })
  closingTime!: string;
}
