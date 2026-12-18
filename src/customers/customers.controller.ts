import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { RequiredRoles } from '../auth/decorators/required-roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CustomersService } from './customers.service';
import { FilterAppointmentsDto } from '../common/dto/filter-appointments.dto';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { GetSlotsDto } from './dto/get-slots.dto';
import { SearchBusinessesDto } from './dto/search-businesses.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@RequiredRoles(UserRole.CUSTOMER)
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get('businesses')
  async searchBusinesses(@Query() searchDto: SearchBusinessesDto) {
    return this.customersService.searchBusinesses(searchDto);
  }

  @Get('businesses/:businessId')
  async getBusiness(
    @Param(
      'businessId',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Business not found'),
      }),
    )
    businessId: string,
  ) {
    return this.customersService.getBusiness(businessId);
  }

  @Get('businesses/:businessId/slots')
  async getSlots(
    @Param(
      'businessId',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Business not found'),
      }),
    )
    businessId: string,
    @Query() slotsDto: GetSlotsDto,
  ) {
    return this.customersService.getSlots(businessId, slotsDto);
  }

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

  @Post(':id/appointments')
  async bookAppointment(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Customer not found'),
      }),
    )
    id: string,
    @Body() dto: CreateAppointmentDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.customersService.bookAppointment(id, user.id, dto);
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
