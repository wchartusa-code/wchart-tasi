import { NextResponse } from 'next/server';
import { getSectors } from '@/lib/api/sahmk';

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' };

export async function GET() {
  try {
    const data = await getSectors();
    return NextResponse.json({ data }, { headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch sectors' }, { status: 500, headers: CACHE_HEADERS });
  }
}
