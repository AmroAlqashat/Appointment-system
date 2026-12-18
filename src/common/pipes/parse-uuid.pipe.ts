import { NotFoundException, ParseUUIDPipe } from '@nestjs/common';

export const parseUuid = (notFoundMessage: string) =>
  new ParseUUIDPipe({
    exceptionFactory: () => new NotFoundException(notFoundMessage),
  });
