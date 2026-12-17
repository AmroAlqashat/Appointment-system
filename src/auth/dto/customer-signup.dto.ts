import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsPhoneNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PasswordDto } from '../../common/dto/password.dto';

export class CustomerSignupDto extends PasswordDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'First name must be a valid string.' })
  @MaxLength(200, { message: 'First name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'First name must be at least 2 characters long.' })
  firstName!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Last name must be a valid string.' })
  @MaxLength(200, { message: 'Last name cannot exceed 200 characters.' })
  @MinLength(2, { message: 'Last name must be at least 2 characters long.' })
  lastName!: string;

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
}
