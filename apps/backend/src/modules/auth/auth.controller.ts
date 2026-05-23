import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { User } from '@prisma/client';

const COOKIE_OPTIONS = (production: boolean) => ({
  httpOnly: true,
  secure: production,
  sameSite: production ? ('strict' as const) : ('lax' as const),
  path: '/',
});

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Public()
  @Post('register')
  async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) res: Response) {
    const { user, tokens } = await this.auth.register(dto);
    this.setCookies(res, tokens);
    return this.publicUser(user);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const { user, tokens } = await this.auth.login(dto);
    this.setCookies(res, tokens);
    return this.publicUser(user);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = req.cookies?.refresh_token as string | undefined;
    if (!token) throw new UnauthorizedException('Missing refresh token');
    const tokens = await this.auth.refresh(token);
    this.setCookies(res, tokens);
    return { ok: true };
  }

  @HttpCode(HttpStatus.OK)
  @Post('logout')
  async logout(@CurrentUser() user: User, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(user.id);
    const opts = COOKIE_OPTIONS(process.env.NODE_ENV === 'production');
    res.clearCookie('access_token', opts);
    res.clearCookie('refresh_token', opts);
    return { ok: true };
  }

  @Get('me')
  me(@CurrentUser() user: User) {
    return this.publicUser(user);
  }

  private setCookies(res: Response, tokens: { accessToken: string; refreshToken: string }): void {
    const opts = COOKIE_OPTIONS(process.env.NODE_ENV === 'production');
    res.cookie('access_token', tokens.accessToken, { ...opts, maxAge: 15 * 60 * 1000 });
    res.cookie('refresh_token', tokens.refreshToken, {
      ...opts,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  private publicUser(user: User) {
    const { password: _password, ...rest } = user;
    return rest;
  }
}
