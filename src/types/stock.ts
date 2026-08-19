export interface StockQuote {
  symbol: string;
  name: string;
  nameAr: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  close: number;
  previousClose: number;
  volume: number;
  value: number;
  trades: number;
  marketCap: number;
  sector: string;
}

export interface OHLCV {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TASICompany {
  symbol: string;
  name: string;
  nameAr: string;
  sector: string;
  sectorAr: string;
  isREIT: boolean;
  isFund: boolean;
}
