import type { Response } from 'express';

export const ACCESS_TOKEN_COOKIE = 'accessToken';
export const REFRESH_TOKEN_COOKIE = 'refreshToken';

export function setAuthCookies(
  response: Response,
  tokens: {
    accessToken: string;
    accessTokenExpiresAt: Date;
    refreshToken: string;
    refreshTokenExpiresAt: Date;
  },
) {
  const isProduction = process.env.NODE_ENV === 'production';

  response.cookie(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    expires: tokens.accessTokenExpiresAt,
  });

  // Only sent to /auth routes (refresh, logout), not on every request.
  response.cookie(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/auth',
    expires: tokens.refreshTokenExpiresAt,
  });
}

export function clearAuthCookies(response: Response) {
  const isProduction = process.env.NODE_ENV === 'production';
  const options = {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax' as const,
  };

  // Path must match the one used when setting, or the browser keeps the cookie.
  response.clearCookie(ACCESS_TOKEN_COOKIE, { ...options, path: '/' });
  response.clearCookie(REFRESH_TOKEN_COOKIE, { ...options, path: '/auth' });
}
