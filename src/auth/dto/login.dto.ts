import { Transform } from 'class-transformer';
import { trim } from '../../common/helper/trim';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class LoginDto {
  @Transform(trim)
  @IsEmail({}, { message: 'Email must be a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  email!: string;

  @IsString({ message: 'Password must be a valid string.' })
  @MaxLength(128, { message: 'Password cannot exceed 128 characters.' })
  @IsNotEmpty({ message: 'Password is required.' })
  password!: string;
}
