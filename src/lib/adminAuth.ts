import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'vr_admin_session';
export type UserRole = 'admin' | 'staff';

const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');
function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || `vr-ac-tech-${EPHEMERAL_SECRET}`;
}

const PASSWORD_SALT = crypto.randomBytes(16).toString('hex');

const ADMIN_PASS_DERIVED = crypto.scryptSync(
  process.env.ADMIN_PASSWORD || 'VRACMECH2026@',
  PASSWORD_SALT,
  64
);
const STAFF_PASS_DERIVED = crypto.scryptSync(
  process.env.STAFF_PASSWORD || 'staffVRACMECH2026@',
  PASSWORD_SALT,
  64
);

function timingSafeTextEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyRoleCredentials(
  requestedRole: UserRole,
  username: string,
  password: string
): boolean {
  const cleanUser = username.trim();
  const candidateDerived = crypto.scryptSync(password, PASSWORD_SALT, 64);

  if (requestedRole === 'admin') {
    const expectedUser = process.env.ADMIN_USERNAME || 'admin';
    return (
      timingSafeTextEqual(cleanUser, expectedUser) &&
      crypto.timingSafeEqual(candidateDerived, ADMIN_PASS_DERIVED)
    );
  }

  const expectedStaffUser = process.env.STAFF_USERNAME || 'staff';
  return (
    timingSafeTextEqual(cleanUser, expectedStaffUser) &&
    crypto.timingSafeEqual(candidateDerived, STAFF_PASS_DERIVED)
  );
}

// In-memory brute-force protection per client IP
const failedAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    return { allowed: true };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

export function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearLoginFailures(ip: string): void {
  failedAttempts.delete(ip);
}

export interface SessionPayload {
  u: string;
  role: UserRole;
  exp: number;
}

export function createSignedSessionToken(username: string, role: UserRole): string {
  const payload: SessionPayload = {
    u: username,
    role,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySignedSessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, providedSig] = token.split('.', 2);
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const bufProvided = Buffer.from(providedSig, 'utf8');
  const bufExpected = Buffer.from(expectedSig, 'utf8');
  if (bufProvided.length !== bufExpected.length) return null;
  if (!crypto.timingSafeEqual(bufProvided, bufExpected)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (
      !parsed.u ||
      (parsed.role !== 'admin' && parsed.role !== 'staff') ||
      typeof parsed.exp !== 'number' ||
      Date.now() > parsed.exp
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAuthenticatedSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySignedSessionToken(token);
}

export async function getAuthenticatedAdmin(): Promise<SessionPayload | null> {
  const session = await getAuthenticatedSession();
  if (!session || session.role !== 'admin') return null;
  return session;
}
