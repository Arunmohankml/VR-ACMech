import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  checkLoginRateLimit,
  clearLoginFailures,
  createSignedSessionToken,
  recordLoginFailure,
  verifyRoleCredentials,
  type UserRole,
} from '../../../../lib/adminAuth';

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'local';

  const rate = checkLoginRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many login attempts. Please try again in ${rate.retryAfterSec} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: { username?: string; password?: string; role?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const role: UserRole = body.role === 'staff' ? 'staff' : 'admin';

  if (!username || !password) {
    return NextResponse.json(
      { error: 'Please enter both username and password.' },
      { status: 400 }
    );
  }

  if (!verifyRoleCredentials(role, username, password)) {
    recordLoginFailure(ip);
    return NextResponse.json(
      { error: `Invalid ${role} username or password.` },
      { status: 401 }
    );
  }

  clearLoginFailures(ip);
  const token = createSignedSessionToken(username.trim(), role);
  const res = NextResponse.json({
    authenticated: true,
    username: username.trim(),
    role,
  });

  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  });

  return res;
}
