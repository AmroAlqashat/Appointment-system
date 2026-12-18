import { IsISO8601, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID('4', { message: 'Service is not valid.' })
  @IsNotEmpty({ message: 'Service is required.' })
  serviceId!: string;

  @IsISO8601({ strict: true }, { message: 'Start time is not a valid date.' })
  @IsNotEmpty({ message: 'Start time is required.' })
  startsAt!: string;
}
