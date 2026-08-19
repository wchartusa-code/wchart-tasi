import useSWR from 'swr';
import { StockQuote } from '@/types/stock';
import { OHLCV } from '@/types/stock';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function useStockQuote(symbol: string) {
  return useSWR<{ data: StockQuote }>(
    symbol ? `/api/stocks/${symbol}` : null,
    fetcher,
    { refreshInterval: 60000 }
  );
}

export function useStockHistory(symbol: string) {
  return useSWR<{ data: OHLCV[] }>(
    symbol ? `/api/stocks/${symbol}?history=true` : null,
    fetcher,
    { revalidateOnFocus: false }
  );
}

export function useStockSearch(query: string) {
  return useSWR<{ data: Array<{ symbol: string; name: string; nameAr: string; sector: string }> }>(
    query.length >= 1 ? `/api/stocks/search?q=${encodeURIComponent(query)}` : null,
    fetcher
  );
}
