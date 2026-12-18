import {
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  MaxLength,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'passwordsMatch', async: false })
export class PasswordsMatch implements ValidatorConstraintInterface {
  validate(confirmPassword: unknown, args: ValidationArguments): boolean {
    const dto = args.object as PasswordDto;

    return (
      typeof confirmPassword === 'string' && confirmPassword === dto.password
    );
  }
}

export class PasswordDto {
  @IsStrongPassword(
    { minLength: 8, minUppercase: 1, minNumbers: 1, minSymbols: 1 },
    {
      message:
        'Password must be at least 8 characters and include 1 uppercase letter, 1 number, and 1 symbol.',
    },
  )
  @MaxLength(128, { message: 'Password cannot exceed 128 characters.' })
  @IsNotEmpty({ message: 'Password is required.' })
  password!: string;

  @IsString({ message: 'Confirm password must be a valid string.' })
  @Validate(PasswordsMatch, { message: 'Passwords do not match.' })
  @IsNotEmpty({ message: 'Confirm password is required.' })
  confirmPassword!: string;
}
