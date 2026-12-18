import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppointmentStatus } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { FilterAppointmentsDto } from '../common/dto/filter-appointments.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  private readonly saltRounds: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {
    this.saltRounds = this.configService.get<number>('SALT_ROUNDS')!;
  }

  async getCustomer(id: string, actorId: string) {
    await this.assertOwnCustomer(id, actorId);

    const customer = await this.prisma.customers.findUniqueOrThrow({
      where: { id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        phone: true,
        createdAt: true,
        user: { select: { email: true } },
      },
    });

    return {
      id: customer.id,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.user.email,
      phone: customer.phone,
      createdAt: customer.createdAt,
    };
  }

  async updateCustomer(id: string, actorId: string, dto: UpdateCustomerDto) {
    await this.assertOwnCustomer(id, actorId);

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
          data: {
            email: dto.email?.toLowerCase(),
            passwordHash,
          },
        }),
        this.prisma.customers.update({
          where: { id },
          data: {
            firstName: dto.firstName,
            lastName: dto.lastName,
            phone: dto.phone,
          },
        }),
      ]);
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        const target = error.meta?.target as string[] | undefined;
        throw new ConflictException(
          target?.includes('phone')
            ? 'Phone number already in use'
            : 'Email already in use',
        );
      }
      throw error;
    }

    return this.getCustomer(id, actorId);
  }

  async getAppointments(
    id: string,
    actorId: string,
    filterDto: FilterAppointmentsDto,
  ) {
    await this.assertOwnCustomer(id, actorId);

    const isPast = filterDto.tab === 'past';

    return this.prisma.appointments.findMany({
      where: {
        customerId: id,
        status: isPast
          ? AppointmentStatus.COMPLETED
          : { in: [AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED] },
      },
      select: {
        id: true,
        startsAt: true,
        endsAt: true,
        price: true,
        status: true,
        service: { select: { id: true, name: true, durationMinutes: true } },
        business: { select: { id: true, businessName: true, address: true } },
      },
      orderBy: { startsAt: isPast ? 'desc' : 'asc' },
    });
  }

  async cancelAppointment(id: string, actorId: string, appointmentId: string) {
    await this.assertOwnCustomer(id, actorId);

    const appointment = await this.prisma.appointments.findFirst({
      where: { id: appointmentId, customerId: id },
      select: { status: true },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    if (appointment.status === AppointmentStatus.COMPLETED) {
      throw new ConflictException(
        'Completed appointments cannot be cancelled. Please contact the business.',
      );
    }

    await this.prisma.appointments.delete({ where: { id: appointmentId } });

    return { message: 'Appointment cancelled successfully' };
  }

  private async assertOwnCustomer(id: string, actorId: string) {
    const customer = await this.prisma.customers.findUnique({
      where: { id },
      select: { userId: true },
    });
    if (!customer) throw new NotFoundException('Customer not found');
    if (customer.userId !== actorId) {
      throw new ForbiddenException('You can only access your own account');
    }
  }
}
