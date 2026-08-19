'use client';

import { useEffect, useRef, memo, useMemo } from 'react';
import {
  createChart,
  IChartApi,
  ISeriesApi,
  CandlestickData,
  HistogramData,
  LineData,
  CandlestickSeries,
  HistogramSeries,
  LineSeries,
} from 'lightweight-charts';
import { useChartStore } from '@/stores/chartStore';
import { useStockHistory, useStockQuote } from '@/lib/hooks/useStockData';
import { computeAllIndicators } from '@/lib/analysis/indicators';
import { formatPrice, formatPercent } from '@/lib/utils/format';

function StockChartInner() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const bbUpperSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bbLowerSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);

  const { selectedSymbol } = useChartStore();
  const { data: historyData } = useStockHistory(selectedSymbol);
  const { data: quoteData } = useStockQuote(selectedSymbol);

  const quote = quoteData?.data;
  const history = useMemo(() => historyData?.data ?? [], [historyData?.data]);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 500,
      layout: {
        background: { color: '#ffffff' },
        textColor: '#333',
      },
      grid: {
        vertLines: { color: '#f0f0f0' },
        horzLines: { color: '#f0f0f0' },
      },
      crosshair: { mode: 0 },
      timeScale: { borderColor: '#e0e0e0', timeVisible: true },
      rightPriceScale: { borderColor: '#e0e0e0' },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderUpColor: '#22c55e',
      borderDownColor: '#ef4444',
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: 'volume',
    });

    chart.priceScale('volume').applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    const bbUpperSeries = chart.addSeries(LineSeries, {
      color: 'rgba(59, 130, 246, 0.5)',
      lineWidth: 1,
      priceLineVisible: false,
      lastValueVisible: false,
    });

    const bbLowerSeries = chart.addSeries(LineSeries, {
      color: 'rgba(59, 130, 246, 0.5)',
      lineWidth: 1,
      priceLineVisible: false,
      lastValueVisible: false,
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;
    bbUpperSeriesRef.current = bbUpperSeries;
    bbLowerSeriesRef.current = bbLowerSeries;

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (!history.length || !candleSeriesRef.current || !volumeSeriesRef.current) return;

    const candleData: CandlestickData[] = history.map(d => ({
      time: d.time,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    const volumeData: HistogramData[] = history.map(d => ({
      time: d.time,
      value: d.volume,
      color: d.close >= d.open ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)',
    }));

    candleSeriesRef.current.setData(candleData);
    volumeSeriesRef.current.setData(volumeData);

    const indicators = computeAllIndicators(history);

    const bbUpperData: LineData[] = [];
    const bbLowerData: LineData[] = [];
    history.forEach((d, i) => {
      if (indicators.bbUpper[i]) {
        bbUpperData.push({ time: d.time, value: indicators.bbUpper[i] });
      }
      if (indicators.bbLower[i]) {
        bbLowerData.push({ time: d.time, value: indicators.bbLower[i] });
      }
    });

    bbUpperSeriesRef.current?.setData(bbUpperData);
    bbLowerSeriesRef.current?.setData(bbLowerData);

    chartRef.current?.timeScale().fitContent();
  }, [history]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-gray-900">{quote?.nameAr || selectedSymbol}</span>
          <span className="text-sm text-gray-500">{selectedSymbol}</span>
          {quote && (
            <>
              <span className="text-lg font-bold">{formatPrice(quote.price)}</span>
              <span className={`text-sm ${quote.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatPercent(quote.changePercent)}
              </span>
            </>
          )}
        </div>
      </div>
      <div ref={chartContainerRef} className="flex-1 min-h-[500px]" />
    </div>
  );
}

const StockChart = memo(StockChartInner);
export default StockChart;
