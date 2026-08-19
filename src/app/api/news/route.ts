import { NextResponse } from 'next/server';
import { fetchMarketNews } from '@/lib/api/news';

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' };

export async function GET() {
  try {
    const data = await fetchMarketNews();
    return NextResponse.json({ data }, { headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500, headers: CACHE_HEADERS });
  }
}
