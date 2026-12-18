import { IsISO8601, IsNotEmpty, IsUUID, Matches } from 'class-validator';

export class GetSlotsDto {
  @IsUUID('4', { message: 'Service is not valid.' })
  @IsNotEmpty({ message: 'Service is required.' })
  serviceId!: string;

  @IsISO8601({ strict: true }, { message: 'Date is not a valid date.' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format.',
  })
  @IsNotEmpty({ message: 'Date is required.' })
  date!: string;
}
