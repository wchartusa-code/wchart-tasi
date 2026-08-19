import { OHLCV } from '@/types/stock';
import { AnalysisResult, TimingResult, ConfirmationResult, RiskManagement } from '@/types/analysis';
import { TASICompany } from '@/types/stock';
import { analyzeTrend } from './trend';
import {
  computeAllIndicators, calculateFibonacciLevels, calculateVolumeAverage,
} from './indicators';
import {
  RSI_OVERBOUGHT, RSI_PULLBACK_HIGH, RSI_PULLBACK_LOW,
  ATR_SL_MULTIPLIER, ATR_TP1_MULTIPLIER, ATR_TP2_MULTIPLIER, ATR_TP3_MULTIPLIER,
  RSI_OVERSOLD,
} from '@/constants/config';

function analyzeTiming(data: OHLCV[], indicators: ReturnType<typeof computeAllIndicators>): TimingResult {
  const lastIdx = data.length - 1;
  const rsi14 = indicators.rsi14[lastIdx] ?? 50;

  const high = Math.max(...data.map(d => d.high));
  const low = Math.min(...data.map(d => d.low));
  const fibLevels = calculateFibonacciLevels(high, low);
  const currentPrice = data[lastIdx].close;

  const fibRange = high - low;
  let fibonacciLevel = 0;
  if (Math.abs(currentPrice - fibLevels.level382) / fibRange < 0.05) fibonacciLevel = 38.2;
  else if (Math.abs(currentPrice - fibLevels.level500) / fibRange < 0.05) fibonacciLevel = 50;
  else if (Math.abs(currentPrice - fibLevels.level618) / fibRange < 0.05) fibonacciLevel = 61.8;

  const pullbackDetected = rsi14 >= RSI_PULLBACK_LOW && rsi14 <= RSI_PULLBACK_HIGH;
  const rsiFromOverbought = rsi14 < RSI_OVERBOUGHT && rsi14 > RSI_PULLBACK_LOW;

  return { fibonacciLevel, rsi14, pullbackDetected, rsiFromOverbought };
}

function analyzeConfirmation(data: OHLCV[], indicators: ReturnType<typeof computeAllIndicators>): ConfirmationResult {
  const lastIdx = data.length - 1;
  const volumes = data.map(d => d.volume);
  const volumeAvg = calculateVolumeAverage(volumes);
  const currentVolume = volumes[lastIdx] || 0;
  const avgVolume = volumeAvg[lastIdx] || 1;
  const volumeVsAvg = currentVolume / (avgVolume || 1);
  const aboveVWAP = data[lastIdx].close > (indicators.vwap[lastIdx] ?? data[lastIdx].close);
  const volumeConfirmed = volumeVsAvg > 1.0 && aboveVWAP;

  return { volumeVsAvg, aboveVWAP, volumeConfirmed };
}

function calculateRisk(data: OHLCV[], indicators: ReturnType<typeof computeAllIndicators>): RiskManagement {
  const lastIdx = data.length - 1;
  const atr14 = indicators.atr14[lastIdx] || 0;
  const currentPrice = data[lastIdx].close;

  return {
    atr14,
    stopLoss: currentPrice - atr14 * ATR_SL_MULTIPLIER,
    takeProfit1: currentPrice + atr14 * ATR_TP1_MULTIPLIER,
    takeProfit2: currentPrice + atr14 * ATR_TP2_MULTIPLIER,
    takeProfit3: currentPrice + atr14 * ATR_TP3_MULTIPLIER,
  };
}

function checkSpecialAlert(
  data: OHLCV[],
  indicators: ReturnType<typeof computeAllIndicators>
): boolean {
  const lastIdx = data.length - 1;
  const rsi = indicators.rsi14[lastIdx] ?? 50;
  const bbLower = indicators.bbLower[lastIdx] ?? 0;
  const currentPrice = data[lastIdx].close;
  const high = Math.max(...data.map(d => d.high));
  const low = Math.min(...data.map(d => d.low));
  const fibLevels = calculateFibonacciLevels(high, low);
  const volumes = data.map(d => d.volume);
  const volumeAvg = calculateVolumeAverage(volumes);
  const volRatio = (volumes[lastIdx] || 0) / (volumeAvg[lastIdx] || 1);

  return (
    rsi < RSI_OVERSOLD &&
    currentPrice <= bbLower * 1.02 &&
    Math.abs(currentPrice - fibLevels.level618) / (high - low || 1) < 0.05 &&
    volRatio > 1.5
  );
}

export function generateSignal(
  company: TASICompany,
  data: OHLCV[]
): AnalysisResult | null {
  if (data.length < 30) return null;

  const trend = analyzeTrend(data);
  const indicators = computeAllIndicators(data);
  const timing = analyzeTiming(data, indicators);
  const confirmation = analyzeConfirmation(data, indicators);
  const risk = calculateRisk(data, indicators);
  const specialAlert = checkSpecialAlert(data, indicators);

  const lastIdx = data.length - 1;
  const currentPrice = data[lastIdx].close;
  const prevPrice = data[lastIdx - 1]?.close ?? currentPrice;

  let signal: AnalysisResult['signal'] = 'AVOID';
  const reasons: string[] = [];

  if (trend.direction === 'uptrend') {
    reasons.push('الاتجاه العام صاعد');
    if (timing.pullbackDetected || timing.rsiFromOverbought) {
      reasons.push('توقيت الدخول مناسب (تراجع + RSI)');
      if (confirmation.volumeConfirmed) {
        signal = 'BUY';
        reasons.push('تأكيد السيولة والاختراق');
      } else {
        signal = 'WATCH';
        reasons.push('في انتظار تأكيد الحجم');
      }
    } else {
      signal = 'WATCH';
      reasons.push('في انتظار تراجع');
    }
  } else if (trend.direction === 'downtrend') {
    signal = 'AVOID';
    reasons.push('الاتجاه العام هابط - تجنب الشراء');
  } else {
    signal = 'WATCH';
    reasons.push('الاتجاه جانب');
  }

  if (specialAlert) {
    reasons.push('تنبيه خاص: RSI + Bollinger + Fib 61.8% + حجم مرتفع');
  }

  return {
    symbol: company.symbol,
    name: company.name,
    nameAr: company.nameAr,
    price: currentPrice,
    change: currentPrice - prevPrice,
    changePercent: prevPrice > 0 ? ((currentPrice - prevPrice) / prevPrice) * 100 : 0,
    volume: data[lastIdx].volume,
    sector: company.sectorAr,
    trend,
    timing,
    confirmation,
    risk,
    signal,
    specialAlert,
    signalReason: reasons.join(' | '),
  };
}
