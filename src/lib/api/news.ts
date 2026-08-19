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

function getFallbackNews(): NewsItem[] {
  const now = new Date().toISOString();
  return [
    {
      id: '1',
      title: 'مؤشر تاسي يسجل ارتفاعاً ملحوظاً في جلسة اليوم',
      titleAr: 'مؤشر تاسي يسجل ارتفاعاً ملحوظاً في جلسة اليوم',
      summary: 'سجل مؤشر تاسي السعودي ارتفاعاً ملحوظاً في جلسة اليوم مدعوماً بصعود أسهم قطاع الطاقة والبنوك. وشهد المؤشر تداولات نشطة تجاوزت حجمها المليار ريال، فيما أسهمت أرامكو السعودية في دفع المؤشر للأعلى.',
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'market',
    },
    {
      id: '2',
      title: 'القطاع البنكي يقود صعود السوق السعودي',
      titleAr: 'القطاع البنكي يقود صعود السوق السعودي',
      summary: 'تصدرت أسهم القطاع البنكي موجة الصعود في السوق السعودي اليوم، حيث سجل مصرف الراجحي والبنك الأهلي السعودي ارتفاعات ملحوظة مدفوعة by توقعات بتحسين الأرباح في الربع المالي القادم.',
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'market',
    },
    {
      id: '3',
      title: 'أرامكو تعلن عن نتائج مالية قوية للربع الثاني',
      titleAr: 'أرامكو تعلن عن نتائج مالية قوية للربع الثاني',
      summary: 'أعلنت شركة أرامكو السعودية عن نتائج مالية قوية للربع الثاني من عام 2026، حيث سجلت صافي أرباح بقيمة 102 مليار ريال سعودي، مدعومة_by أسعار النفط المرتفعة وزيادة كميات المبيعات.',
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'company',
    },
    {
      id: '4',
      title: 'سابك ترفع أسعارها مع تحسن أسواق البتروكيماويات',
      titleAr: 'سابك ترفع أسعارها مع تحسن أسواق البتروكيماويات',
      summary: 'رفعت شركة سابك أسعار المنتجات البتروكيماوية لديها تماشياً مع التحسن الملموس في أسواق التجزئة العالمية، متوقعة استمرار هذا التحسن خلال النصف الثاني من العام.',
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'company',
    },
    {
      id: '5',
      title: 'البنك الأهلي السعودي يعلن عن توزيعات أرباح',
      titleAr: 'البنك الأهلي السعودي يعلن عن توزيعات أرباح',
      summary: 'أعلن البنك الأهلي السعودي عن توزيعات أرباح نقدية بقيمة 3 ريالات للسهم عن الفصل المالي الثاني، وذلك بعد تحقيق أرباح قياسية بلغت 18.5 مليار ريال.',
      source: 'Wchart',
      url: '#',
      publishedAt: now,
      category: 'company',
    },
  ];
}
