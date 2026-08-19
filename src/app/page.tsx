'use client';

import { useEffect, useState } from 'react';
import TickerBar from '@/components/layout/TickerBar';
import PriceTicker from '@/components/layout/PriceTicker';
import Header from '@/components/layout/Header';
import StockChart from '@/components/chart/StockChart';
import StockTable from '@/components/analysis/StockTable';
import NewsFeed from '@/components/news/NewsFeed';
import { AnalysisResult } from '@/types/analysis';

const DISCLAIMER = 'منصة تعليمية إرشادية للتحليل الفني فقط - وليست توصية شراء أو بيع أو استثمار - التداول ينطوي على مخاطر مرتفعة';

export default function Home() {
  const [analysisStocks, setAnalysisStocks] = useState<AnalysisResult[]>([]);
  const [analysisLoading, setAnalysisLoading] = useState(true);
  const [analysisError, setAnalysisError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchAnalysis() {
      try {
        const res = await fetch('/api/analysis', { signal: controller.signal });
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setAnalysisStocks(data.data || []);
      } catch {
        if (!controller.signal.aborted) setAnalysisError(true);
      } finally {
        if (!controller.signal.aborted) setAnalysisLoading(false);
      }
    }
    fetchAnalysis();
    return () => controller.abort();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <TickerBar />
      <PriceTicker />
      <Header />

      <main className="flex-1 max-w-[1600px] mx-auto w-full px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-4">
          <div className="lg:col-span-7 bg-white rounded-lg border border-gray-200 overflow-hidden">
            <StockChart />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-900">شركات تنطبق الشروط</h2>
                <p className="text-xs text-gray-500 mt-1">
                  الاتجاه صاعد + توقيت الدخول + تأكيد السيولة
                </p>
              </div>
              <div className="max-h-[400px] overflow-y-auto">
                {analysisLoading ? (
                  <div className="p-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                    <p className="text-sm text-gray-500">جاري تحليل الشركات...</p>
                  </div>
                ) : analysisError ? (
                  <div className="p-8 text-center">
                    <p className="text-sm text-red-500">خطأ في تحميل البيانات</p>
                  </div>
                ) : (
                  <StockTable stocks={analysisStocks} />
                )}
              </div>
            </div>

            <NewsFeed />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-4 px-4 text-center" dir="rtl" role="contentinfo">
        <p className="text-xs text-gray-500">{DISCLAIMER}</p>
      </footer>
    </div>
  );
}
