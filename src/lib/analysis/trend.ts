import { OHLCV } from '@/types/stock';
import { TrendResult } from '@/types/analysis';

export function analyzeTrend(data: OHLCV[]): TrendResult {
  if (data.length < 30) {
    return {
      direction: 'sideways',
      monthlyHigh: 0,
      monthlyLow: 0,
      shortTermTrend: 'up',
      longTermTrend: 'up',
    };
  }

  const last30 = data.slice(-30);
  const last60 = data.slice(-60);
  const last120 = data.slice(-120);

  const monthlyHigh = Math.max(...last30.map(d => d.high));
  const monthlyLow = Math.min(...last30.map(d => d.low));

  const currentPrice = data[data.length - 1].close;
  const highRange = monthlyHigh;
  const lowRange = monthlyLow;
  const rangePosition = (currentPrice - lowRange) / (highRange - lowRange || 1);

  const shortTermMA10 = last30.slice(-10).reduce((s, d) => s + d.close, 0) / 10;
  const shortTermMA20 = last30.slice(-20).reduce((s, d) => s + d.close, 0) / Math.min(20, last30.length);
  const shortTermTrend: 'up' | 'down' = shortTermMA10 > shortTermMA20 ? 'up' : 'down';

  const longTermMA50 = last60.slice(-50).reduce((s, d) => s + d.close, 0) / Math.min(50, last60.length);
  const longTermMA100 = last120.slice(-100).reduce((s, d) => s + d.close, 0) / Math.min(100, last120.length);
  const longTermTrend: 'up' | 'down' = longTermMA50 > longTermMA100 ? 'up' : 'down';

  let direction: TrendResult['direction'] = 'sideways';
  if (shortTermTrend === 'up' && longTermTrend === 'up' && rangePosition > 0.5) {
    direction = 'uptrend';
  } else if (shortTermTrend === 'down' && longTermTrend === 'down' && rangePosition < 0.5) {
    direction = 'downtrend';
  }

  return { direction, monthlyHigh, monthlyLow, shortTermTrend, longTermTrend };
}
