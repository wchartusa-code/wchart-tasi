export interface MarketSummary {
  index: string;
  value: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: number;
  valueTraded: number;
  advances: number;
  declines: number;
  unchanged: number;
  timestamp: string;
}

export interface MarketMover {
  symbol: string;
  name: string;
  nameAr: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

export interface SectorPerformance {
  name: string;
  nameAr: string;
  change: number;
  changePercent: number;
  volume: number;
  leaders: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  titleAr: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
  category: string;
}

export interface MarqueeItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}
