import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';

@Injectable()
export class PasswordService {
  private readonly saltRounds: number;

  constructor(private readonly configService: ConfigService) {
    this.saltRounds = this.configService.get<number>('SALT_ROUNDS')!;
  }

  hash(password: string) {
    return bcrypt.hash(password, this.saltRounds);
  }

  compare(password: string, passwordHash: string) {
    return bcrypt.compare(password, passwordHash);
  }
}
