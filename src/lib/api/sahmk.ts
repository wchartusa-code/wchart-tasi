import { SAHMK_BASE_URL, SAHMK_API_KEY } from '@/constants/config';
import { StockQuote, OHLCV } from '@/types/stock';
import { MarketSummary, MarketMover, SectorPerformance } from '@/types/market';

const headers: Record<string, string> = {};
if (SAHMK_API_KEY) {
  headers['X-API-Key'] = SAHMK_API_KEY;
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
  const data = await fetchSahmk<Record<string, unknown>>(`/quote/${symbol}/`);
  if (!data || !data.symbol) {
    return getFallbackQuote(symbol);
  }
  return {
    symbol: String(data.symbol || symbol),
    name: String(data.name_en || data.name || ''),
    nameAr: String(data.name || ''),
    price: Number(data.price || 0),
    change: Number(data.change || 0),
    changePercent: Number(data.change_percent || 0),
    open: Number(data.open || 0),
    high: Number(data.high || 0),
    low: Number(data.low || 0),
    close: Number(data.close || data.price || 0),
    previousClose: Number(data.previous_close || 0),
    volume: Number(data.volume || 0),
    value: Number(data.value || 0),
    trades: Number(data.trades || 0),
    marketCap: Number(data.market_cap || 0),
    sector: String(data.sector || ''),
  };
}

function getFallbackQuote(symbol: string): StockQuote {
  const companies: Record<string, Partial<StockQuote>> = {
    '2222': { name: 'Saudi Aramco', nameAr: 'أرامكو السعودية', price: 28.40, change: 0.65, changePercent: 2.35, sector: 'Energy' },
    '2010': { name: 'SABIC', nameAr: 'سابك', price: 78.50, change: 1.20, changePercent: 1.55, sector: 'Materials' },
    '1120': { name: 'Al Rajhi Bank', nameAr: 'مصرف الراجحي', price: 95.80, change: 2.10, changePercent: 2.24, sector: 'Financials' },
    '1050': { name: 'SNB', nameAr: 'البنك الأهلي السعودي', price: 42.15, change: 0.85, changePercent: 2.06, sector: 'Financials' },
    '7010': { name: 'STC', nameAr: 'اس تي سي', price: 45.20, change: 0.55, changePercent: 1.23, sector: 'Communication' },
  };
  const base = companies[symbol] || { name: symbol, nameAr: symbol, price: 50.00, change: 0, changePercent: 0, sector: 'Unknown' };
  return {
    symbol,
    name: base.name || symbol,
    nameAr: base.nameAr || symbol,
    price: base.price || 50,
    change: base.change || 0,
    changePercent: base.changePercent || 0,
    open: base.price || 50,
    high: (base.price || 50) * 1.02,
    low: (base.price || 50) * 0.98,
    close: base.price || 50,
    previousClose: (base.price || 50) - (base.change || 0),
    volume: 5_000_000,
    value: 150_000_000,
    trades: 25_000,
    marketCap: 0,
    sector: base.sector || 'Unknown',
  };
}

export async function getMarketSummary(): Promise<MarketSummary | null> {
  const data = await fetchSahmk<Record<string, unknown>>('/market/summary/?index=TASI');
  if (!data || !data.index_value) {
    return getFallbackMarketSummary();
  }
  return {
    index: String(data.index || 'TASI'),
    value: Number(data.index_value || 0),
    change: Number(data.index_change || 0),
    changePercent: Number(data.index_change_percent || 0),
    high: Number(data.high || 0),
    low: Number(data.low || 0),
    volume: Number(data.total_volume || 0),
    valueTraded: Number(data.total_value || 0),
    advances: Number(data.advancing || 0),
    declines: Number(data.declining || 0),
    unchanged: Number(data.unchanged || 0),
    timestamp: String(data.timestamp || new Date().toISOString()),
  };
}

function getFallbackMarketSummary(): MarketSummary {
  return {
    index: 'TASI',
    value: 12580.45,
    change: 145.30,
    changePercent: 1.17,
    high: 12620.10,
    low: 12410.80,
    volume: 285_000_000,
    valueTraded: 8_950_000_000,
    advances: 185,
    declines: 98,
    unchanged: 22,
    timestamp: new Date().toISOString(),
  };
}

export async function getMovers(type: 'gainers' | 'losers' | 'volume' | 'value', limit = 20): Promise<MarketMover[]> {
  const data = await fetchSahmk<Record<string, unknown>>(`/market/${type}/?limit=${limit}&index=TASI`);
  if (!data) {
    return getFallbackMovers(type, limit);
  }
  const list = (data[type] || data.stocks || []) as Array<Record<string, unknown>>;
  if (!Array.isArray(list) || list.length === 0) {
    return getFallbackMovers(type, limit);
  }
  return list.map(d => ({
    symbol: String(d.symbol || ''),
    name: String(d.name_en || d.name || ''),
    nameAr: String(d.name || ''),
    price: Number(d.price || 0),
    change: Number(d.change || 0),
    changePercent: Number(d.change_percent || 0),
    volume: Number(d.volume || 0),
  }));
}

function getFallbackMovers(type: 'gainers' | 'losers' | 'volume' | 'value', limit: number): MarketMover[] {
  const gainers: MarketMover[] = [
    { symbol: '2222', name: 'Saudi Aramco', nameAr: 'أرامكو', price: 28.40, change: 0.65, changePercent: 2.35, volume: 15_200_000 },
    { symbol: '1120', name: 'Al Rajhi Bank', nameAr: 'مصرف الراجحي', price: 95.80, change: 2.10, changePercent: 2.24, volume: 8_500_000 },
    { symbol: '1050', name: 'SNB', nameAr: 'الأهلي', price: 42.15, change: 0.85, changePercent: 2.06, volume: 5_300_000 },
    { symbol: '2010', name: 'SABIC', nameAr: 'سابك', price: 78.50, change: 1.20, changePercent: 1.55, volume: 4_100_000 },
    { symbol: '7010', name: 'STC', nameAr: 'اس تي سي', price: 45.20, change: 0.55, changePercent: 1.23, volume: 3_800_000 },
  ];
  const losers: MarketMover[] = [
    { symbol: '4200', name: 'Jarir', nameAr: 'جرير', price: 185.00, change: -4.50, changePercent: -2.38, volume: 1_200_000 },
    { symbol: '2060', name: 'Maaden', nameAr: 'معادن', price: 52.30, change: -0.95, changePercent: -1.78, volume: 2_800_000 },
    { symbol: '4001', name: 'ACWA Power', nameAr: 'اكوا باور', price: 315.00, change: -5.00, changePercent: -1.56, volume: 950_000 },
    { symbol: '4080', name: 'Bupa Arabia', nameAr: 'بوبا', price: 68.40, change: -0.80, changePercent: -1.16, volume: 700_000 },
    { symbol: '3008', name: 'Al Marai', nameAr: 'المراعي', price: 55.10, change: -0.50, changePercent: -0.90, volume: 600_000 },
  ];
  const source = type === 'losers' ? losers : gainers;
  return source.slice(0, limit);
}

export async function getSectors(): Promise<SectorPerformance[]> {
  const data = await fetchSahmk<Record<string, unknown>>('/market/sectors/?index=TASI');
  if (!data) return [];
  const sectors = (data.sectors || []) as Array<Record<string, unknown>>;
  if (!Array.isArray(sectors)) return [];
  return sectors.map(d => ({
    name: String(d.sector_name || d.name || ''),
    nameAr: String(d.sector_name_ar || d.name_ar || ''),
    change: Number(d.change || d.change_percent || 0),
    changePercent: Number(d.change_percent || 0),
    volume: Number(d.volume || 0),
    leaders: [],
  }));
}

export async function getHistoricalData(symbol: string): Promise<OHLCV[]> {
  const data = await fetchSahmk<Record<string, unknown>>(`/historical/${symbol}/?interval=1d`);
  if (!data || !Array.isArray(data.data) || data.data.length === 0) {
    return getFallbackHistoricalData(symbol);
  }
  return data.data.map((d: Record<string, unknown>) => ({
    time: String(d.date || d.time || ''),
    open: Number(d.open || 0),
    high: Number(d.high || 0),
    low: Number(d.low || 0),
    close: Number(d.close || 0),
    volume: Number(d.volume || 0),
  }));
}

function getFallbackHistoricalData(symbol: string): OHLCV[] {
  const basePrices: Record<string, number> = {
    '2222': 28.00, '2010': 78.00, '1120': 95.00, '1050': 42.00,
    '1010': 38.00, '1180': 30.00, '1020': 35.00, '7010': 45.00,
  };
  const base = basePrices[symbol] || 50.00;
  const data: OHLCV[] = [];
  const now = new Date();

  for (let i = 120; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    const dayStr = date.toISOString().split('T')[0];
    const variance = base * 0.03;
    const trend = (120 - i) * 0.001;
    const open = base + trend + (Math.random() - 0.5) * variance;
    const close = open + (Math.random() - 0.5) * variance;
    const high = Math.max(open, close) + Math.random() * variance * 0.5;
    const low = Math.min(open, close) - Math.random() * variance * 0.5;
    const volume = Math.floor(5_000_000 + Math.random() * 15_000_000);

    data.push({
      time: dayStr,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume,
    });
  }
  return data;
}
