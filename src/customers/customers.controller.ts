import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { RequiredRoles } from '../auth/decorators/required-roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CustomersService } from './customers.service';
import { FilterAppointmentsDto } from '../common/dto/filter-appointments.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@RequiredRoles(UserRole.CUSTOMER)
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get(':id')
  async getCustomer(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Customer not found'),
      }),
    )
    id: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.customersService.getCustomer(id, user.id);
  }

  @Patch(':id')
  async updateCustomer(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Customer not found'),
      }),
    )
    id: string,
    @Body() dto: UpdateCustomerDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.customersService.updateCustomer(id, user.id, dto);
  }

  @Get(':id/appointments')
  async getAppointments(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Customer not found'),
      }),
    )
    id: string,
    @Query() filterDto: FilterAppointmentsDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.customersService.getAppointments(id, user.id, filterDto);
  }

  @Delete(':id/appointments/:appointmentId')
  async cancelAppointment(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Customer not found'),
      }),
    )
    id: string,
    @Param(
      'appointmentId',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Appointment not found'),
      }),
    )
    appointmentId: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.customersService.cancelAppointment(id, user.id, appointmentId);
  }
}
