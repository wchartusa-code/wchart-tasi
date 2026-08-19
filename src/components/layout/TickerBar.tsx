'use client';

export default function TickerBar() {
  const text = 'منصة تعليمية إرشادية للتحليل الفني فقط - وليست توصية شراء أو بيع أو استثمار - التداول ينطوي على مخاطر مرتفعة';

  return (
    <div className="w-full bg-red-900 text-white py-2 overflow-hidden" dir="rtl" role="marquee" aria-label="تنبيه إلزامي">
      <div className="animate-marquee whitespace-nowrap">
        <span className="mx-8 text-sm font-medium">{text}</span>
        <span className="mx-8 text-sm font-medium">{text}</span>
        <span className="mx-8 text-sm font-medium">{text}</span>
        <span className="mx-8 text-sm font-medium">{text}</span>
      </div>
    </div>
  );
}
