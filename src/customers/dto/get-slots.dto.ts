import { IsISO8601, IsUUID, Matches } from 'class-validator';

export class GetSlotsDto {
  @IsUUID('4', { message: 'Service is not valid.' })
  serviceId!: string;

  @IsISO8601({ strict: true }, { message: 'Date is not a valid date.' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format.',
  })
  date!: string;
}
