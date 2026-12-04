import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export const dynamic = 'force-dynamic';

const noStoreHeaders = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
};

/**
 * Health check and Supabase keep-alive endpoint.
 * Executes a minimal read query so scheduled pings keep the Supabase project active.
 */
export async function GET() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.json(
      { ok: false, supabase: 'unconfigured', timestamp: new Date().toISOString() },
      { status: 503, headers: noStoreHeaders }
    );
  }

  try {
    const { error } = await supabase.from('products').select('id').limit(1);

    if (error) {
      return NextResponse.json(
        { ok: false, supabase: 'error', message: error.message, timestamp: new Date().toISOString() },
        { status: 500, headers: noStoreHeaders }
      );
    }

    return NextResponse.json(
      { ok: true, supabase: 'connected', timestamp: new Date().toISOString() },
      { status: 200, headers: noStoreHeaders }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { ok: false, supabase: 'unreachable', message, timestamp: new Date().toISOString() },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
