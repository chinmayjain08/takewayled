import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, ADMIN_SESSION_SECONDS, createSessionToken, safeEqual } from '@/lib/adminSession';

// Best effort only: each serverless instance keeps its own counters.
const MAX_FAILURES = 8;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: NextRequest): string {
  return (
    request.headers.get('x-nf-client-connection-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'unknown'
  );
}

export async function POST(request: NextRequest) {
  const secret = process.env.ADMIN_SECRET_TOKEN?.trim();
  if (!secret) {
    console.error('ADMIN_SECRET_TOKEN is not configured on server.');
    return NextResponse.json(
      { success: false, message: 'Admin authentication is not configured on the server.' },
      { status: 500 }
    );
  }

  const key = clientKey(request);
  const now = Date.now();
  failures.forEach((entry, k) => {
    if (entry.resetAt <= now) failures.delete(k);
  });
  const previous = failures.get(key);
  if (previous && previous.count >= MAX_FAILURES) {
    return NextResponse.json(
      { success: false, message: 'Too many failed attempts. Please try again in 15 minutes.' },
      { status: 429 }
    );
  }

  let token: unknown;
  try {
    token = (await request.json())?.token;
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request.' }, { status: 400 });
  }

  if (typeof token !== 'string' || !safeEqual(token.trim(), secret)) {
    failures.set(key, { count: (previous?.count || 0) + 1, resetAt: previous?.resetAt || now + WINDOW_MS });
    return NextResponse.json({ success: false, message: 'Invalid Admin Secret Token' }, { status: 401 });
  }

  failures.delete(key);
  (await cookies()).set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: ADMIN_SESSION_SECONDS,
  });

  return NextResponse.json({ success: true });
}
