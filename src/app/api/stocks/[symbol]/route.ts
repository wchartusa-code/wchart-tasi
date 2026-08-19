import { NextRequest, NextResponse } from 'next/server';
import { getQuote, getHistoricalData } from '@/lib/api/sahmk';

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' };

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;
  const { searchParams } = request.nextUrl;
  const wantHistory = searchParams.get('history') === 'true';

  try {
    if (wantHistory) {
      const data = await getHistoricalData(symbol);
      return NextResponse.json({ data }, { headers: CACHE_HEADERS });
    }

    const data = await getQuote(symbol);
    if (!data) {
      return NextResponse.json({ error: 'Stock not found' }, { status: 404 });
    }
    return NextResponse.json({ data }, { headers: CACHE_HEADERS });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch stock data' }, { status: 502 });
  }
}
