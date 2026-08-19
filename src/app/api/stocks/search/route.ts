import { NextRequest, NextResponse } from 'next/server';
import { searchCompanies } from '@/constants/companies';

const CACHE_HEADERS = { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' };

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get('q') || '';
  if (query.length < 1) {
    return NextResponse.json({ data: [] }, { headers: CACHE_HEADERS });
  }
  const results = searchCompanies(query).slice(0, 20);
  return NextResponse.json({ data: results }, { headers: CACHE_HEADERS });
}
