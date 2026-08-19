import { NextRequest, NextResponse } from 'next/server';
import { searchCompanies } from '@/constants/companies';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get('q') || '';
  const results = searchCompanies(query);
  return NextResponse.json({ data: results });
}
