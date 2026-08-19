'use client';

import { useChartStore } from '@/stores/chartStore';
import { formatPrice, formatPercent, formatVolume } from '@/lib/utils/format';
import { cn } from '@/lib/utils/cn';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

const SIGNAL_CONFIG = {
  BUY: { label: 'شراء', bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  WATCH: { label: 'مراقبة', bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
  AVOID: { label: 'تجنب', bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
};

interface StockRow {
  symbol: string;
  name: string;
  nameAr: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  sector: string;
  signal: 'BUY' | 'WATCH' | 'AVOID';
  signalReason: string;
  specialAlert: boolean;
  risk: {
    stopLoss: number;
    takeProfit1: number;
    takeProfit2: number;
    takeProfit3: number;
  };
}

export default function StockTable({ stocks }: { stocks: StockRow[] }) {
  const { setSelectedSymbol } = useChartStore();

  if (!stocks.length) {
    return (
      <div className="p-8 text-center text-gray-500" dir="rtl">
        لا توجد بيانات متاحة
      </div>
    );
  }

  return (
    <div className="overflow-x-auto" dir="rtl">
      <table className="w-full text-sm" aria-label="جدول إشارات التحليل الفني">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">الإشارة</th>
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">التنبيه</th>
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">التغير %</th>
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">السعر</th>
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">الحجم</th>
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">القطاع</th>
            <th scope="col" className="px-3 py-2 text-right font-medium text-gray-600">الشركة</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => {
            const config = SIGNAL_CONFIG[stock.signal];
            return (
              <tr
                key={stock.symbol}
                onClick={() => setSelectedSymbol(stock.symbol)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedSymbol(stock.symbol); }}}
                tabIndex={0}
                role="button"
                aria-label={`${stock.nameAr} - ${config.label}`}
                className="border-b border-gray-100 hover:bg-blue-50 focus:bg-blue-50 focus:outline-2 focus:outline-blue-500 cursor-pointer transition-colors"
              >
                <td className="px-3 py-2">
                  <span className={cn(
                    'px-2 py-1 rounded-full text-xs font-bold border',
                    config.bg, config.text, config.border
                  )}>
                    {config.label}
                  </span>
                </td>
                <td className="px-3 py-2">
                  {stock.specialAlert && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold border border-purple-300">
                      تنبيه خاص
                    </span>
                  )}
                </td>
                <td className="px-3 py-2">
                  <div className={cn(
                    'flex items-center gap-1 font-medium',
                    stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                  )}>
                    {stock.changePercent >= 0 ? <FiArrowUp /> : <FiArrowDown />}
                    {formatPercent(stock.changePercent)}
                  </div>
                </td>
                <td className="px-3 py-2 font-mono font-medium">{formatPrice(stock.price)}</td>
                <td className="px-3 py-2 text-gray-500">{formatVolume(stock.volume)}</td>
                <td className="px-3 py-2 text-gray-600">{stock.sector}</td>
                <td className="px-3 py-2">
                  <div>
                    <div className="font-medium text-gray-900">{stock.nameAr}</div>
                    <div className="text-xs text-gray-500">{stock.symbol}</div>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
