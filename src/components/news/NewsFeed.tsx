'use client';

import { useMarketNews } from '@/lib/hooks/useMarketSummary';
import { FiExternalLink } from 'react-icons/fi';

export default function NewsFeed() {
  const { data } = useMarketNews();
  const news = data?.data || [];

  return (
    <div className="bg-white border border-gray-200 rounded-lg" dir="rtl">
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="text-lg font-bold text-gray-900">أخبار السوق</h3>
      </div>
      <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
        {news.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            جاري تحميل الأخبار...
          </div>
        ) : (
          news.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 hover:bg-gray-50 transition-colors"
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
                <FiExternalLink className="text-gray-400 mt-0.5 shrink-0" />
              </div>
            </a>
          ))
        )}
      </div>
    </div>
  );
}
