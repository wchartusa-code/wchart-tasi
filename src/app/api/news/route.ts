import { NextResponse } from 'next/server';
import { fetchMarketNews } from '@/lib/api/news';

export async function GET() {
  const data = await fetchMarketNews();
  return NextResponse.json({ data });
}
