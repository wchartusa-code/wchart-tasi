'use client';

import { useMarketMovers, useMarketSummary } from '@/lib/hooks/useMarketSummary';
import { formatPrice, formatPercent } from '@/lib/utils/format';

export default function PriceTicker() {
  const { data: summaryData, isLoading: summaryLoading } = useMarketSummary();
  const { data: moversData, isLoading: moversLoading } = useMarketMovers();

  const summary = summaryData?.data;
  const movers = moversData?.data || [];
  const isLoading = summaryLoading || moversLoading;

  return (
    <div className="w-full bg-gray-900 text-white py-1.5 overflow-hidden" dir="rtl" role="marquee" aria-label="أسعار الأسهم الحية">
      <div className="animate-marquee-slow whitespace-nowrap flex items-center gap-6">
        {isLoading ? (
          <span className="text-xs text-gray-400 mx-4">جاري تحميل البيانات...</span>
        ) : summary ? (
          <>
            <span className="mx-4 text-sm font-bold text-green-400">
              تاسي: {formatPrice(summary.value)}
              <span className={`mr-1 ${summary.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {formatPercent(summary.changePercent)}
              </span>
            </span>
            {movers.map((item, i) => (
              <span key={item.symbol || i} className="mx-3 text-xs">
                <span className="text-gray-300">{item.name}</span>
                <span className="text-white mx-1">{formatPrice(item.price)}</span>
                <span className={item.changePercent >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {formatPercent(item.changePercent)}
                </span>
              </span>
            ))}
          </>
        ) : (
          <span className="text-xs text-gray-500 mx-4">لا ت بيانات متاحة</span>
        )}
      </div>
    </div>
  );
}
