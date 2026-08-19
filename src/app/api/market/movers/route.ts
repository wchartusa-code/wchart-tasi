import { NextResponse } from 'next/server';
import { getMovers } from '@/lib/api/sahmk';
import { MarqueeItem } from '@/types/market';

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' };

export async function GET() {
  try {
    const [gainers, losers] = await Promise.all([
      getMovers('gainers', 10),
      getMovers('losers', 10),
    ]);

    const items: MarqueeItem[] = [...gainers, ...losers].map(m => ({
      symbol: m.symbol,
      name: m.nameAr || m.name,
      price: m.price,
      change: m.change,
      changePercent: m.changePercent,
    }));

    return NextResponse.json({ data: items }, { headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch movers' }, { status: 500, headers: CACHE_HEADERS });
  }
}
