import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-geist-sans",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1e40af",
};

export const metadata: Metadata = {
  title: "Wchart - TASI | Technical Analysis Platform",
  description: "منصة تعليمية إرشادية للتحليل الفني لسوق الأسهم السعودي (TASI)",
};

const DISCLAIMER = 'منصة تعليمية إرشادية للتحليل الفني فقط - وليست توصية شراء أو بيع أو استثمار - التداول ينطوي على مخاطر مرتفعة';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${notoSansArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

export { DISCLAIMER };
