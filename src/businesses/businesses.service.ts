import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

const serviceSelect = {
  id: true,
  name: true,
  description: true,
  durationMinutes: true,
  price: true,
  isActive: true,
  createdAt: true,
} as const;

@Injectable()
export class BusinessesService {
  private readonly saltRounds: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {
    this.saltRounds = this.configService.get<number>('SALT_ROUNDS')!;
  }

  async getProfile(id: string, actorId: string) {
    await this.assertOwnBusiness(id, actorId);

    const business = await this.prisma.businesses.findUniqueOrThrow({
      where: { id },
      select: {
        id: true,
        ownerFirstName: true,
        ownerLastName: true,
        businessName: true,
        businessCategory: true,
        description: true,
        address: true,
        phone: true,
        secondaryPhone: true,
        createdAt: true,
        user: { select: { email: true } },
      },
    });

    const { user, ...profile } = business;
    return { ...profile, email: user.email };
  }

  async updateProfile(id: string, actorId: string, dto: UpdateBusinessDto) {
    await this.assertOwnBusiness(id, actorId);

    if (dto.email !== undefined || dto.password !== undefined) {
      const user = await this.prisma.users.findUniqueOrThrow({
        where: { id: actorId },
        select: { passwordHash: true },
      });
      const isMatch = await bcrypt.compare(
        dto.currentPassword!,
        user.passwordHash,
      );
      if (!isMatch) {
        throw new UnprocessableEntityException({
          message: 'Validation failed',
          errors: { currentPassword: 'Current password is incorrect.' },
        });
      }
    }

    const passwordHash =
      dto.password !== undefined
        ? await bcrypt.hash(dto.password, this.saltRounds)
        : undefined;

    try {
      await this.prisma.$transaction([
        this.prisma.users.update({
          where: { id: actorId },
          data: { email: dto.email?.toLowerCase(), passwordHash },
        }),
        this.prisma.businesses.update({
          where: { id },
          data: {
            ownerFirstName: dto.ownerFirstName,
            ownerLastName: dto.ownerLastName,
            businessName: dto.businessName,
            businessCategory: dto.businessCategory,
            address: dto.address,
            description: dto.description,
            phone: dto.phone,
            secondaryPhone: dto.secondaryPhone,
          },
        }),
      ]);
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email already in use');
      }
      throw error;
    }

    return this.getProfile(id, actorId);
  }

  async getServices(actorId: string) {
    const businessId = await this.getOwnBusinessId(actorId);

    return this.prisma.services.findMany({
      where: { businessId },
      select: serviceSelect,
      orderBy: { name: 'asc' },
    });
  }

  async createService(actorId: string, dto: CreateServiceDto) {
    const businessId = await this.getOwnBusinessId(actorId);

    try {
      return await this.prisma.services.create({
        data: { ...dto, businessId },
        select: serviceSelect,
      });
    } catch (error) {
      this.handleServiceNameConflict(error);
    }
  }

  async updateService(
    actorId: string,
    serviceId: string,
    dto: UpdateServiceDto,
  ) {
    const businessId = await this.getOwnBusinessId(actorId);

    const service = await this.prisma.services.findFirst({
      where: { id: serviceId, businessId },
      select: { id: true },
    });
    if (!service) throw new NotFoundException('Service not found');

    try {
      return await this.prisma.services.update({
        where: { id: serviceId },
        data: dto,
        select: serviceSelect,
      });
    } catch (error) {
      this.handleServiceNameConflict(error);
    }
  }

  private async getOwnBusinessId(actorId: string) {
    const business = await this.prisma.businesses.findUnique({
      where: { userId: actorId },
      select: { id: true },
    });
    if (!business) throw new NotFoundException('Business not found');
    return business.id;
  }

  private handleServiceNameConflict(error: unknown): never {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('A service with this name already exists');
    }
    throw error;
  }

  private async assertOwnBusiness(id: string, actorId: string) {
    const business = await this.prisma.businesses.findUnique({
      where: { id },
      select: { userId: true },
    });
    if (!business) throw new NotFoundException('Business not found');
    if (business.userId !== actorId) {
      throw new ForbiddenException('You can only access your own business');
    }
  }
}
