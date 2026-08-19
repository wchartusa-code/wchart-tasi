import { NEWS_API_URL, NEWS_API_KEY } from '@/constants/config';
import { NewsItem } from '@/types/market';

interface NewsAPIResponse {
  status: string;
  results: Array<{
    article_id: string;
    title: string;
    link: string;
    source_name: string;
    pubDate: string;
    description: string;
    category: string[];
  }>;
}

export async function fetchMarketNews(): Promise<NewsItem[]> {
  if (!NEWS_API_KEY) return getFallbackNews();

  try {
    const res = await fetch(
      `${NEWS_API_URL}/?apikey=${NEWS_API_KEY}&q=saudi+stock+market+tadawul+tasi&language=ar,en&category=business&size=20`,
      { next: { revalidate: 1800 } }
    );
    if (!res.ok) return getFallbackNews();
    const data: NewsAPIResponse = await res.json();
    if (data.status !== 'success') return getFallbackNews();

    return data.results.map(item => ({
      id: item.article_id,
      title: item.title,
      titleAr: item.title,
      summary: item.description || '',
      source: item.source_name,
      url: item.link,
      publishedAt: item.pubDate,
      category: item.category?.[0] || 'business',
    }));
  } catch {
    return getFallbackNews();
  }
}

const DISCLAIMER = 'منصة تعليمية إرشادية للتحليل الفني فقط - وليست توصية شراء أو بيع أو استثمار - التداول ينطوي على مخاطر مرتفعة';

function getFallbackNews(): NewsItem[] {
  const now = new Date().toISOString();
  return [
    {
      id: '1',
      title: 'مؤشر تاسي يسجل ارتفاعاً ملحوظاً في جلسة اليوم',
      titleAr: 'مؤشر تاسي يسجل ارتفاعاً ملحوظاً في جلسة اليوم',
      summary: DISCLAIMER,
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'market',
    },
    {
      id: '2',
      title: 'القطاع البنكي يقود صعود السوق السعودي',
      titleAr: 'القطاع البنكي يقود صعود السوق السعودي',
      summary: DISCLAIMER,
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'market',
    },
    {
      id: '3',
      title: 'أرامكو تعلن عن نتائج مالية قوية للربع الثاني',
      titleAr: 'أرامكو تعلن عن نتائج مالية قوية للربع الثاني',
      summary: DISCLAIMER,
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'company',
    },
    {
      id: '4',
      title: 'سابك ترفع أسعارها مع تحسن أسواق البتروكيماويات',
      titleAr: 'سابك ترفع أسعارها مع تحسن أسواق البتروكيماويات',
      summary: DISCLAIMER,
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'company',
    },
    {
      id: '5',
      title: 'البنك الأهلي السعودي يعلن عن توزيعات أرباح',
      titleAr: 'البنك الأهلي السعودي يعلن عن توزيعات أرباح',
      summary: DISCLAIMER,
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'company',
    },
  ];
}
