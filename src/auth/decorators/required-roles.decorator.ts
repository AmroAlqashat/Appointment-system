import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../generated/prisma/client';

export const REQUIRED_ROLES_KEY = 'requiredRoles';
export const RequiredRoles = (...roles: UserRole[]) =>
  SetMetadata(REQUIRED_ROLES_KEY, roles);
