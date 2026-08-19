import { NextResponse } from 'next/server';
import { getMarketSummary } from '@/lib/api/sahmk';

export async function GET() {
  const data = await getMarketSummary();
  if (!data) {
    return NextResponse.json(
      { error: 'Failed to fetch market summary' },
      { status: 502 }
    );
  }
  return NextResponse.json({ data });
}
