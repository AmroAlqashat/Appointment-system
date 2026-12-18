import { IsISO8601, IsUUID } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID('4', { message: 'Service is not valid.' })
  serviceId!: string;

  @IsISO8601({ strict: true }, { message: 'Start time is not a valid date.' })
  startsAt!: string;
}
