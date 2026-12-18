import { IsIn, IsOptional } from 'class-validator';

export class FilterAppointmentsDto {
  @IsOptional()
  @IsIn(['upcoming', 'past'], { message: 'Tab must be upcoming or past.' })
  tab?: 'upcoming' | 'past';
}
