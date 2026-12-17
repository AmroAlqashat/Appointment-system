import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): { id: string } => {
    const request = ctx.switchToHttp().getRequest<{ user?: { id: string } }>();

    // Only JwtAuthGuard sets request.user.
    if (!request.user?.id)
      throw new UnauthorizedException('Please log in first');
    return request.user;
  },
);
