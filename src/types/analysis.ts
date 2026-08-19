export type TrendDirection = 'uptrend' | 'downtrend' | 'sideways';
export type SignalType = 'BUY' | 'WATCH' | 'AVOID';

export interface TrendResult {
  direction: TrendDirection;
  monthlyHigh: number;
  monthlyLow: number;
  shortTermTrend: 'up' | 'down';
  longTermTrend: 'up' | 'down';
}

export interface TimingResult {
  fibonacciLevel: number;
  rsi14: number;
  pullbackDetected: boolean;
  rsiFromOverbought: boolean;
}

export interface ConfirmationResult {
  volumeVsAvg: number;
  aboveVWAP: boolean;
  volumeConfirmed: boolean;
}

export interface RiskManagement {
  atr14: number;
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number;
  takeProfit3: number;
}

export interface AnalysisResult {
  symbol: string;
  name: string;
  nameAr: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  sector: string;

  trend: TrendResult;
  timing: TimingResult;
  confirmation: ConfirmationResult;
  risk: RiskManagement;

  signal: SignalType;
  specialAlert: boolean;
  signalReason: string;
}

export interface IndicatorValues {
  rsi14: number[];
  atr14: number[];
  bbUpper: number[];
  bbMiddle: number[];
  bbLower: number[];
  vwap: number[];
  fibLevels: {
    level382: number;
    level500: number;
    level618: number;
  };
}
