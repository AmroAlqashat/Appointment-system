import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserRole } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import bcrypt from 'bcrypt';
import { buildWeeklyAvailability } from '../common/helper/build-weekly-availabilty';
import { PrismaService } from '../prisma/prisma.service';
import { BusinessSignupDto } from './dto/business-signup.dto';
import { CustomerSignupDto } from './dto/customer-signup.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private readonly saltRounds: number;

  constructor(
    private configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.saltRounds = this.configService.get<number>('SALT_ROUNDS')!; // Used ! because we impelemented Joi in app.module
  }

  async createCustomer(customerSignupDto: CustomerSignupDto) {
    const { firstName, lastName, email, password } = customerSignupDto;
    const lowerEmail = email.trim().toLowerCase();

    try {
      const hashedPassword = await bcrypt.hash(password, this.saltRounds);

      const user = await this.prisma.users.create({
        data: {
          email: lowerEmail,
          passwordHash: hashedPassword,
          role: UserRole.CUSTOMER,
          customer: { create: { firstName, lastName } },
        },
        select: {
          id: true,
          email: true,
          role: true,
          createdAt: true,
          customer: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      return { user, message: 'Customer created successfully' };
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email already in use');
      }
      throw error;
    }
  }

  async createBusiness(businessSignupDto: BusinessSignupDto) {
    const {
      ownerFirstName,
      ownerLastName,
      email,
      password,
      businessName,
      businessCategory,
      description,
      address,
      openingTime,
      closingTime,
    } = businessSignupDto;

    const lowerEmail = email.trim().toLowerCase();

    if (openingTime >= closingTime) {
      throw new BadRequestException('Closing time must be after opening time');
    }

    try {
      const hashedPassword = await bcrypt.hash(password, this.saltRounds);

      const result = await this.prisma.$transaction(async (tx) => {
        const user = await tx.users.create({
          data: {
            email: lowerEmail,
            passwordHash: hashedPassword,
            role: UserRole.BUSINESS,
            business: {
              create: {
                ownerFirstName,
                ownerLastName,
                businessName,
                businessCategory,
                address,
                description,
              },
            },
          },
          select: {
            id: true,
            email: true,
            role: true,
            createdAt: true,
            business: {
              select: {
                id: true,
                ownerFirstName: true,
                ownerLastName: true,
                businessName: true,
                businessCategory: true,
                address: true,
                description: true,
                rating: true,
                reviewCount: true,
              },
            },
          },
        });

        await tx.availabilities.createMany({
          data: buildWeeklyAvailability(
            user.business!.id,
            openingTime,
            closingTime,
          ),
        });

        return { user, message: 'Business created successfully' };
      });

      return result;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email already in use');
      }
      throw error;
    }
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const lowerEmail = email.trim().toLowerCase();

    const user = await this.prisma.users.findUnique({
      where: { email: lowerEmail },
      select: { passwordHash: true },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return { message: 'Credentials verified successfully' };
  }
}
