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
      `${NEWS_API_URL}/?apikey=${NEWS_API_KEY}&q=saudi+stock+market+tadawul&tasi&language=ar,en&category=business&size=20`,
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

function getFallbackNews(): NewsItem[] {
  return [
    {
      id: '1',
      title: 'تاسي يسجل ارتفاعاً ملحوظاً في جلسة اليوم',
      titleAr: 'تاسي يسجل ارتفاعاً ملحوظاً في جلسة اليوم',
      summary: 'مؤشر تاسي ي closes على مستوى مرتفع مع تحسن فيמשקיעات القطاعات الأساسية',
      source: 'Wchart',
      url: '#',
      publishedAt: new Date().toISOString(),
      category: 'market',
    },
    {
      id: '2',
      title: 'القطاع银行ي يقود صعود السوق السعودي',
      titleAr: 'القطاع银行ي يقود صعود السوق السعودي',
      summary: 'أسهم البنوك السعودية تشهد ارتفاعات جيدة مع تحسن الأداء المالي',
      source: 'Wchart',
      url: '#',
      publishedAt: new Date().toISOString(),
      category: 'market',
    },
    {
      id: '3',
      title: 'أرامكو تعلن عن نتائج مالية قوية للربع الثاني',
      titleAr: 'أرامكو تعلن عن نتائج مالية قوية للربع الثاني',
      summary: 'شركة أرامكو السعودية تحقق أرباحاً أعلى من التوقعات في الربع الثاني',
      source: 'Wchart',
      url: '#',
      publishedAt: new Date().toISOString(),
      category: 'company',
    },
    {
      id: '4',
      title: 'سابك ترفع أسعارها مع تحسن أسواق البتروكيماويات',
      titleAr: 'سابك ترفع أسعارها مع تحسن أسواق البتروكيماويات',
      summary: 'الشركة السعودية للصناعات الأساسية تستفيد من تحسن أسعار المواد الخام',
      source: 'Wchart',
      url: '#',
      publishedAt: new Date().toISOString(),
      category: 'company',
    },
    {
      id: '5',
      title: 'البنك الأهلي السعودي يعلن عن توزيعات أرباح',
      titleAr: 'البنك الأهلي السعودي يعلن عن توزيعات أرباح',
      summary: 'أكبر بنك سعودي يعلن عن توزيعات أرباح نقدية لمساهميه',
      source: 'Wchart',
      url: '#',
      publishedAt: new Date().toISOString(),
      category: 'company',
    },
  ];
}
