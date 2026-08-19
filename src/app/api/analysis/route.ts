import { NextRequest, NextResponse } from 'next/server';
import { getHistoricalData } from '@/lib/api/sahmk';
import { getTASICompanies } from '@/constants/companies';
import { generateSignal } from '@/lib/analysis/signals';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const symbol = searchParams.get('symbol');

  if (symbol) {
    const company = getTASICompanies().find(c => c.symbol === symbol);
    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }
    try {
      const history = await getHistoricalData(symbol);
      if (!history.length) {
        return NextResponse.json({ error: 'No data available' }, { status: 404 });
      }
      const result = generateSignal(company, history);
      return NextResponse.json({ data: result });
    } catch {
      return NextResponse.json({ error: 'Failed to fetch data' }, { status: 502 });
    }
  }

  const companies = getTASICompanies().slice(0, 30);

  const results = await Promise.all(
    companies.map(async (company) => {
      try {
        const history = await getHistoricalData(company.symbol);
        if (history.length >= 30) {
          return generateSignal(company, history);
        }
        return null;
      } catch {
        return null;
      }
    })
  );

  return NextResponse.json({ data: results.filter(Boolean) });
}
