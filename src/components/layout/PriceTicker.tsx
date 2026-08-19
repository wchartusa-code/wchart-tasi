'use client';

import { useMarketMovers } from '@/lib/hooks/useMarketSummary';
import { useMarketSummary } from '@/lib/hooks/useMarketSummary';
import { formatPrice, formatPercent } from '@/lib/utils/format';

export default function PriceTicker() {
  const { data: summaryData } = useMarketSummary();
  const { data: moversData } = useMarketMovers();

  const summary = summaryData?.data;
  const movers = moversData?.data || [];

  return (
    <div className="w-full bg-gray-900 text-white py-1.5 overflow-hidden" dir="rtl">
      <div className="animate-marquee-slow whitespace-nowrap flex items-center gap-6">
        {summary && (
          <span className="mx-4 text-sm font-bold text-green-400">
            تاسي: {formatPrice(summary.value)}
            <span className={`mr-1 ${summary.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {formatPercent(summary.changePercent)}
            </span>
          </span>
        )}
        {movers.map((item, i) => (
          <span key={item.symbol || i} className="mx-3 text-xs">
            <span className="text-gray-300">{item.name}</span>
            <span className="text-white mx-1">{formatPrice(item.price)}</span>
            <span className={item.changePercent >= 0 ? 'text-green-400' : 'text-red-400'}>
              {formatPercent(item.changePercent)}
            </span>
          </span>
        ))}
        {!summary && !movers.length && (
          <span className="text-xs text-gray-400">جاري تحميل البيانات...</span>
        )}
      </div>
    </div>
  );
}
