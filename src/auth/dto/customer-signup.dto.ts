import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PasswordDto } from '../../common/dto/password.dto';

export class CustomerSignupDto extends PasswordDto {
  @Transform(trim)
  @IsString({ message: 'First name must be a valid string.' })
  @MaxLength(200, { message: 'First name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'First name must be at least 2 characters long.' })
  @IsNotEmpty({ message: 'First name is required.' })
  firstName!: string;

  @Transform(trim)
  @IsString({ message: 'Last name must be a valid string.' })
  @MaxLength(200, { message: 'Last name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'Last name must be at least 2 characters long.' })
  @IsNotEmpty({ message: 'Last name is required.' })
  lastName!: string;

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
}
