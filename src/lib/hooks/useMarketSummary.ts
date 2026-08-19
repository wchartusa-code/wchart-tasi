import useSWR from 'swr';
import { MarketSummary, MarqueeItem } from '@/types/market';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function useMarketSummary() {
  return useSWR<{ data: MarketSummary }>('/api/market/summary', fetcher, {
    refreshInterval: 300000,
  });
}

export function useMarketMovers() {
  return useSWR<{ data: MarqueeItem[] }>('/api/market/movers', fetcher, {
    refreshInterval: 300000,
  });
}

export function useMarketNews() {
  return useSWR<{ data: Array<{ id: string; title: string; summary: string; source: string; url: string; publishedAt: string }> }>(
    '/api/news',
    fetcher,
    { revalidateOnFocus: false }
  );
}
