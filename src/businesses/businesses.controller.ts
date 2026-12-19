import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UserRole } from '../generated/prisma/client';
import { RequiredRoles } from '../auth/decorators/required-roles.decorator';
import { parseUuid } from '../common/pipes/parse-uuid.pipe';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { FilterAppointmentsDto } from '../common/dto/filter-appointments.dto';
import { BusinessesService } from './businesses.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@RequiredRoles(UserRole.BUSINESS)
@Controller('businesses')
export class BusinessesController {
  constructor(private readonly businessesService: BusinessesService) {}

  @Get(':id/profile')
  async getProfile(
    @Param('id', parseUuid('Business not found'))
    id: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.getProfile(id, user.id);
  }

  @Patch(':id/profile')
  async updateProfile(
    @Param('id', parseUuid('Business not found'))
    id: string,
    @Body() dto: UpdateBusinessDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.updateProfile(id, user.id, dto);
  }

  @Get('services')
  async getServices(@CurrentUser() user: { id: string }) {
    return this.businessesService.getServices(user.id);
  }

  @Post('services')
  async createService(
    @Body() dto: CreateServiceDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.createService(user.id, dto);
  }

  @Patch('services/:serviceId')
  async updateService(
    @Param('serviceId', parseUuid('Service not found'))
    serviceId: string,
    @Body() dto: UpdateServiceDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.updateService(user.id, serviceId, dto);
  }

  @Get('availability')
  async getAvailability(@CurrentUser() user: { id: string }) {
    return this.businessesService.getAvailability(user.id);
  }

  @Put('availability')
  async updateAvailability(
    @Body() dto: UpdateAvailabilityDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.updateAvailability(user.id, dto);
  }

  @Get('appointments')
  async getAppointments(
    @Query() filterDto: FilterAppointmentsDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.getAppointments(user.id, filterDto);
  }

  @Patch('appointments/:appointmentId/confirm')
  async confirmAppointment(
    @Param('appointmentId', parseUuid('Appointment not found'))
    appointmentId: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.confirmAppointment(user.id, appointmentId);
  }

  @Patch('appointments/:appointmentId/complete')
  async completeAppointment(
    @Param('appointmentId', parseUuid('Appointment not found'))
    appointmentId: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.completeAppointment(user.id, appointmentId);
  }

  @Delete('appointments/:appointmentId')
  @HttpCode(204)
  async rejectAppointment(
    @Param('appointmentId', parseUuid('Appointment not found'))
    appointmentId: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.rejectAppointment(user.id, appointmentId);
  }
}
