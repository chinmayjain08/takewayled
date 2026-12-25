import { createHash, createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'admin_session';
export const ADMIN_SESSION_SECONDS = 60 * 60 * 24 * 7;

function getSecret(): string {
  return (process.env.ADMIN_SECRET_TOKEN || '').trim();
}

/** Constant-time comparison that also hides the length of the inputs. */
export function safeEqual(a: string, b: string): boolean {
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

function sign(expires: string, secret: string): string {
  return createHmac('sha256', secret).update(`admin-session:${expires}`).digest('hex');
}

/** Changing ADMIN_SECRET_TOKEN invalidates every session already issued. */
export function createSessionToken(): string {
  const secret = getSecret();
  if (!secret) throw new Error('ADMIN_SECRET_TOKEN is not configured.');
  const expires = String(Date.now() + ADMIN_SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, secret)}`;
}

export function isValidSessionToken(token: string | undefined): boolean {
  const secret = getSecret();
  if (!secret || !token) return false;
  const [expires, signature, extra] = token.split('.');
  if (!expires || !signature || extra !== undefined || !/^\d+$/.test(expires)) return false;
  return safeEqual(signature, sign(expires, secret)) && Number(expires) > Date.now();
}

export async function isAdmin(): Promise<boolean> {
  return isValidSessionToken((await cookies()).get(ADMIN_COOKIE)?.value);
}

/** Server actions are public endpoints, so every admin action must call this first. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error('Your admin session has expired. Please log in again.');
}
