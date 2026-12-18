import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CustomersModule } from './customers/customers.module';
import { BusinessesModule } from './businesses/businesses.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';

@Module({
  imports: [
    AuthModule,
    CustomersModule,
    BusinessesModule,
    PrismaModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        SALT_ROUNDS: Joi.number().integer().min(4).max(15).default(12),
        JWT_SECRET: Joi.string().required(),
        JWT_ACCESS_EXPIRES_MINUTES: Joi.number().integer().min(1).default(15),
        REFRESH_TOKEN_EXPIRES_DAYS: Joi.number().integer().min(1).default(7),
        DATABASE_URL: Joi.string().required(),
        CLIENT_URL: Joi.string().uri().default('http://localhost:3001'),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
