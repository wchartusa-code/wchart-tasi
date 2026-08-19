import { NextRequest, NextResponse } from 'next/server';
import { getQuote, getHistoricalData } from '@/lib/api/sahmk';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;
  const { searchParams } = request.nextUrl;
  const wantHistory = searchParams.get('history') === 'true';

  if (wantHistory) {
    const data = await getHistoricalData(symbol);
    return NextResponse.json({ data });
  }

  const data = await getQuote(symbol);
  if (!data) {
    return NextResponse.json({ error: 'Stock not found' }, { status: 404 });
  }
  return NextResponse.json({ data });
}
