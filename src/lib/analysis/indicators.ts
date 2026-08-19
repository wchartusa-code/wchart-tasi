import { OHLCV } from '@/types/stock';
import { IndicatorValues } from '@/types/analysis';
import {
  RSI_PERIOD, ATR_PERIOD, BB_PERIOD, BB_STD_DEV,
  FIB_382, FIB_500, FIB_618,
} from '@/constants/config';

export function calculateRSI(closes: number[], period = RSI_PERIOD): number[] {
  const rsi: number[] = new Array(closes.length).fill(50);
  if (closes.length < period + 1) return rsi;

  let avgGain = 0;
  let avgLoss = 0;

  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) avgGain += diff;
    else avgLoss += Math.abs(diff);
  }
  avgGain /= period;
  avgLoss /= period;

  rsi[period] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);

  for (let i = period + 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? Math.abs(diff) : 0;
    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;
    rsi[i] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);
  }

  return rsi;
}

export function calculateATR(data: OHLCV[], period = ATR_PERIOD): number[] {
  const atr: number[] = new Array(data.length).fill(0);
  if (data.length < 2) return atr;

  const tr: number[] = [data[0].high - data[0].low];
  for (let i = 1; i < data.length; i++) {
    const hl = data[i].high - data[i].low;
    const hc = Math.abs(data[i].high - data[i - 1].close);
    const lc = Math.abs(data[i].low - data[i - 1].close);
    tr.push(Math.max(hl, hc, lc));
  }

  if (tr.length < period) return atr;

  let sum = 0;
  for (let i = 0; i < period; i++) sum += tr[i];
  atr[period - 1] = sum / period;

  for (let i = period; i < tr.length; i++) {
    atr[i] = (atr[i - 1] * (period - 1) + tr[i]) / period;
  }

  return atr;
}

export function calculateBollingerBands(
  closes: number[],
  period = BB_PERIOD,
  stdDevMultiplier = BB_STD_DEV
): { upper: number[]; middle: number[]; lower: number[] } {
  const length = closes.length;
  const upper: number[] = new Array(length).fill(0);
  const middle: number[] = new Array(length).fill(0);
  const lower: number[] = new Array(length).fill(0);

  for (let i = period - 1; i < length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) sum += closes[j];
    const mean = sum / period;

    let variance = 0;
    for (let j = i - period + 1; j <= i; j++) variance += (closes[j] - mean) ** 2;
    const stdDev = Math.sqrt(variance / period);

    middle[i] = mean;
    upper[i] = mean + stdDevMultiplier * stdDev;
    lower[i] = mean - stdDevMultiplier * stdDev;
  }

  return { upper, middle, lower };
}

export function calculateVWAP(data: OHLCV[]): number[] {
  const vwap: number[] = [];
  let cumulativeTPV = 0;
  let cumulativeVolume = 0;

  for (const candle of data) {
    const tp = (candle.high + candle.low + candle.close) / 3;
    cumulativeTPV += tp * candle.volume;
    cumulativeVolume += candle.volume;
    vwap.push(cumulativeVolume > 0 ? cumulativeTPV / cumulativeVolume : candle.close);
  }

  return vwap;
}

export function calculateFibonacciLevels(high: number, low: number) {
  const range = high - low;
  return {
    level382: high - range * FIB_382,
    level500: high - range * FIB_500,
    level618: high - range * FIB_618,
  };
}

export function calculateVolumeAverage(volumes: number[], period = 20): number[] {
  const avg: number[] = new Array(volumes.length).fill(0);
  for (let i = period - 1; i < volumes.length; i++) {
    let sum = 0;
    for (let j = i - period + 1; j <= i; j++) sum += volumes[j];
    avg[i] = sum / period;
  }
  return avg;
}

export function computeAllIndicators(data: OHLCV[]): IndicatorValues {
  const closes = data.map(d => d.close);

  const rsi14 = calculateRSI(closes);
  const { upper: bbUpper, middle: bbMiddle, lower: bbLower } = calculateBollingerBands(closes);
  const vwap = calculateVWAP(data);

  const high = Math.max(...data.map(d => d.high));
  const low = Math.min(...data.map(d => d.low));
  const fibLevels = calculateFibonacciLevels(high, low);

  return { rsi14, atr14: calculateATR(data), bbUpper, bbMiddle, bbLower, vwap, fibLevels };
}
