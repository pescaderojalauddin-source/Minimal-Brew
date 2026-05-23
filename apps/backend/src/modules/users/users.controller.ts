import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { User } from '@prisma/client';

@ApiTags('users')
@Controller('users')
export class UsersController {
  @Get('me')
  me(@CurrentUser() user: User) {
    const { password: _password, ...rest } = user;
    return rest;
  }
}
