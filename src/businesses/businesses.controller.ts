import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { RequiredRoles } from '../auth/decorators/required-roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { BusinessesService } from './businesses.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@RequiredRoles(UserRole.BUSINESS)
@Controller('businesses')
export class BusinessesController {
  constructor(private readonly businessesService: BusinessesService) {}

  @Get(':id/profile')
  async getProfile(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Business not found'),
      }),
    )
    id: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.getProfile(id, user.id);
  }

  @Patch(':id/profile')
  async updateProfile(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Business not found'),
      }),
    )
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
    @Param(
      'serviceId',
      new ParseUUIDPipe({
        exceptionFactory: () => new NotFoundException('Service not found'),
      }),
    )
    serviceId: string,
    @Body() dto: UpdateServiceDto,
    @CurrentUser() user: { id: string },
  ) {
    return this.businessesService.updateService(user.id, serviceId, dto);
  }
}
