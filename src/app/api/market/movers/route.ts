import { NextResponse } from 'next/server';
import { getMovers } from '@/lib/api/sahmk';
import { MarqueeItem } from '@/types/market';

export async function GET() {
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

  return NextResponse.json({ data: items });
}
