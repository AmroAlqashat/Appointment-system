import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsInt,
  IsNotEmpty,
  Matches,
  Max,
  Min,
  Validate,
  ValidateNested,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { TIME_REGEX } from '../../common/constants/time';

// "HH:mm" strings compare correctly as plain strings.
@ValidatorConstraint({ name: 'endAfterStart', async: false })
class EndAfterStart implements ValidatorConstraintInterface {
  validate(endTime: unknown, args: ValidationArguments): boolean {
    const day = args.object as DayAvailabilityDto;
    return typeof endTime === 'string' && endTime > day.startTime;
  }
}

export class DayAvailabilityDto {
  @IsInt({ message: 'Day of week must be a whole number.' })
  @Min(0, { message: 'Day of week must be between 0 and 6.' })
  @Max(6, { message: 'Day of week must be between 0 and 6.' })
  @IsNotEmpty({ message: 'Day of week is required.' })
  dayOfWeek!: number;

  @Matches(TIME_REGEX, { message: 'Start time must be in HH:mm format.' })
  @IsNotEmpty({ message: 'Start time is required.' })
  startTime!: string;

  @Matches(TIME_REGEX, { message: 'End time must be in HH:mm format.' })
  @Validate(EndAfterStart, { message: 'End time must be after start time.' })
  @IsNotEmpty({ message: 'End time is required.' })
  endTime!: string;
}

export class UpdateAvailabilityDto {
  @ValidateNested({ each: true })
  @Type(() => DayAvailabilityDto)
  @ArrayUnique((day: DayAvailabilityDto) => day.dayOfWeek, {
    message: 'Each day can only appear once.',
  })
  @ArrayMaxSize(7, { message: 'A week cannot have more than 7 days.' })
  @IsArray({ message: 'Days must be a list.' })
  @IsNotEmpty({ message: 'Days are required.' })
  days!: DayAvailabilityDto[];
}
