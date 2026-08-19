'use client';

import { useState } from 'react';
import { useMarketNews } from '@/lib/hooks/useMarketSummary';
import { FiExternalLink, FiX } from 'react-icons/fi';

interface NewsDetail {
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  url: string;
}

export default function NewsFeed() {
  const { data, isLoading, error } = useMarketNews();
  const news = data?.data || [];
  const [selected, setSelected] = useState<NewsDetail | null>(null);

  return (
    <div className="bg-white border border-gray-200 rounded-lg" dir="rtl">
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="text-lg font-bold text-gray-900">أخبار السوق</h3>
      </div>
      <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
        {isLoading ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
            جاري تحميل الأخبار...
          </div>
        ) : error ? (
          <div className="p-4 text-center text-red-500 text-sm">
            <p>خطأ في تحميل الأخبار</p>
            <p className="text-xs text-gray-400 mt-1">تحقق من اتصالك بالإنترنت</p>
          </div>
        ) : news.length === 0 ? (
          <div className="p-4 text-center text-gray-400 text-sm">
            لا توجد أخبار متاحة
          </div>
        ) : (
          news.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected({
                title: item.title,
                summary: item.summary || 'اضغط لقراءة المزيد',
                source: item.source,
                publishedAt: item.publishedAt,
                url: item.url,
              })}
              className="w-full text-right px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer"
              aria-label={item.title}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{item.source}</span>
                    <span className="text-xs text-gray-400">
                      {new Date(item.publishedAt).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                </div>
                <FiExternalLink className="text-gray-400 mt-0.5 shrink-0" aria-hidden="true" />
              </div>
            </button>
          ))
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white rounded-lg max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <h4 className="text-base font-bold text-gray-900 truncate flex-1">{selected.title}</h4>
              <button
                onClick={() => setSelected(null)}
                className="p-1 hover:bg-gray-100 rounded-full mr-2"
                aria-label="إغلاق"
              >
                <FiX className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="px-4 py-4">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                <span>{selected.source}</span>
                <span>-</span>
                <span>{new Date(selected.publishedAt).toLocaleDateString('ar-SA')}</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {selected.summary}
              </p>
              {selected.url && selected.url !== '#' && (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-4 text-sm text-blue-600 hover:text-blue-800"
                >
                  <FiExternalLink className="w-4 h-4" />
                  قراءة الخبر الأصلي
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
