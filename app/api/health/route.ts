import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

/** Lightweight Supabase DB ping for BetterStack uptime monitoring & anti-pause keepalive. */
export async function GET() {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from('accounts')
      .select('id', { count: 'exact', head: true })
      .limit(1);

    if (error) {
      return NextResponse.json(
        { status: 'error', message: error.message },
        { status: 503, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    return NextResponse.json(
      { status: 'ok', supabase: 'connected', timestamp: new Date().toISOString() },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { status: 'error', message },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
