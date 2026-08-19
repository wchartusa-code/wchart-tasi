import { NextResponse } from 'next/server';
import { getMarketSummary } from '@/lib/api/sahmk';

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' };

export async function GET() {
  try {
    const data = await getMarketSummary();
    if (!data) {
      return NextResponse.json({ error: 'Failed to fetch market summary' }, { status: 502, headers: CACHE_HEADERS });
    }
    return NextResponse.json({ data }, { headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500, headers: CACHE_HEADERS });
  }
}
