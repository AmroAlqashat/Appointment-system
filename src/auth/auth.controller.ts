import {
  Body,
  Controller,
  HttpCode,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { CustomerSignupDto } from './dto/customer-signup.dto';
import { BusinessSignupDto } from './dto/business-signup.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorator';
import {
  clearAuthCookies,
  REFRESH_TOKEN_COOKIE,
  setAuthCookies,
} from './helpers/auth-cookies';

@Public()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('signup/customer')
  async customerSignup(@Body() customerSignupDto: CustomerSignupDto) {
    return this.authService.createCustomer(customerSignupDto);
  }

  @Post('signup/business')
  businessSignup(@Body() businessSignupDto: BusinessSignupDto) {
    return this.authService.createBusiness(businessSignupDto);
  }

  @Post('login')
  @HttpCode(200)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const tokens = await this.authService.login(loginDto);
    setAuthCookies(response, tokens);
    return { message: 'Logged in successfully' };
  }

  @Post('refresh')
  @HttpCode(200)
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const tokens = await this.authService.refresh(
      request.cookies[REFRESH_TOKEN_COOKIE] as string | undefined,
    );
    setAuthCookies(response, tokens);
    return { message: 'Tokens refreshed successfully' };
  }

  @Post('logout')
  @HttpCode(200)
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.authService.logout(
      request.cookies[REFRESH_TOKEN_COOKIE] as string | undefined,
    );
    clearAuthCookies(response);
    return { message: 'Logged out successfully' };
  }
}
