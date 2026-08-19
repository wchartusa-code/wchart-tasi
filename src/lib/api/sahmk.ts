import { SAHMK_BASE_URL, SAHMK_API_KEY } from '@/constants/config';
import { StockQuote, OHLCV } from '@/types/stock';
import { MarketSummary, MarketMover, SectorPerformance } from '@/types/market';

const headers: Record<string, string> = {};
if (SAHMK_API_KEY) {
  headers['Authorization'] = `Bearer ${SAHMK_API_KEY}`;
}

async function fetchSahmk<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${SAHMK_BASE_URL}${endpoint}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getQuote(symbol: string): Promise<StockQuote | null> {
  const data = await fetchSahmk<{ data: Record<string, unknown> }>(`/quote/${symbol}/`);
  if (!data?.data) return null;
  const d = data.data;
  return {
    symbol: String(d.symbol || symbol),
    name: String(d.name || ''),
    nameAr: String(d.name_ar || d.name || ''),
    price: Number(d.price || d.last || 0),
    change: Number(d.change || 0),
    changePercent: Number(d.change_percent || d.change_percent || 0),
    open: Number(d.open || 0),
    high: Number(d.high || 0),
    low: Number(d.low || 0),
    close: Number(d.close || d.price || 0),
    previousClose: Number(d.previous_close || 0),
    volume: Number(d.volume || 0),
    value: Number(d.value || 0),
    trades: Number(d.trades || 0),
    marketCap: Number(d.market_cap || 0),
    sector: String(d.sector || ''),
  };
}

export async function getMarketSummary(): Promise<MarketSummary | null> {
  const data = await fetchSahmk<{ data: Record<string, unknown> }>('/market/summary/');
  if (!data?.data) return null;
  const d = data.data;
  return {
    index: String(d.index || 'TASI'),
    value: Number(d.value || d.price || 0),
    change: Number(d.change || 0),
    changePercent: Number(d.change_percent || 0),
    high: Number(d.high || 0),
    low: Number(d.low || 0),
    volume: Number(d.volume || 0),
    valueTraded: Number(d.value_traded || 0),
    advances: Number(d.advances || 0),
    declines: Number(d.declines || 0),
    unchanged: Number(d.unchanged || 0),
    timestamp: String(d.timestamp || new Date().toISOString()),
  };
}

export async function getMovers(type: 'gainers' | 'losers' | 'volume' | 'value', limit = 20): Promise<MarketMover[]> {
  const data = await fetchSahmk<{ data: Array<Record<string, unknown>> }>(`/market/${type}/`);
  if (!data?.data) return [];
  return data.data.slice(0, limit).map(d => ({
    symbol: String(d.symbol || ''),
    name: String(d.name || ''),
    nameAr: String(d.name_ar || d.name || ''),
    price: Number(d.price || 0),
    change: Number(d.change || 0),
    changePercent: Number(d.change_percent || 0),
    volume: Number(d.volume || 0),
  }));
}

export async function getSectors(): Promise<SectorPerformance[]> {
  const data = await fetchSahmk<{ data: Array<Record<string, unknown>> }>('/market/sectors/');
  if (!data?.data) return [];
  return data.data.map(d => ({
    name: String(d.name || ''),
    nameAr: String(d.name_ar || d.name || ''),
    change: Number(d.change || 0),
    changePercent: Number(d.change_percent || 0),
    volume: Number(d.volume || 0),
    leaders: Array.isArray(d.leaders) ? d.leaders.map(String) : [],
  }));
}

export async function getHistoricalData(symbol: string): Promise<OHLCV[]> {
  const data = await fetchSahmk<{ data: Array<Record<string, unknown>> }>(`/historical/${symbol}/?interval=1d`);
  if (!data?.data) return [];
  return data.data.map(d => ({
    time: String(d.date || d.time || ''),
    open: Number(d.open || 0),
    high: Number(d.high || 0),
    low: Number(d.low || 0),
    close: Number(d.close || 0),
    volume: Number(d.volume || 0),
  }));
}
