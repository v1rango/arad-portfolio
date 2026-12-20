import { Metadata } from "next";
import WebAppShowcaseClient from "@/components/demos/WebAppShowcaseClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RelatedArticles from "@/components/RelatedArticles";
import { SITE_URL, PERSONAL_DATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "طراحی وب‌اپلیکیشن و داشبورد اختصاصی (دموی زنده) | آراد وفایی",
  description:
    "دموی زنده پنل مدیریت و اتوماسیون سازمانی با ۳ تم اختصاصی. توسعه وب‌اپلیکیشن با Next.js 16 و PostgreSQL، پاسخ سرور زیر ۵۰ms و مشاوره رایگان فنی.",
  alternates: {
    canonical: `${SITE_URL}/services/web-app`,
  },
  openGraph: {
    title: "طراحی وب‌اپلیکیشن و داشبورد اختصاصی (دموی زنده) | آراد وفایی",
    description:
      "دموی زنده پنل مدیریت و خط لوله اتوماسیون تسک‌ها با ۳ تم اختصاصی و پاسخ‌دهی سرور زیر ۵۰ میلی‌ثانیه.",
    url: `${SITE_URL}/services/web-app`,
    siteName: `${PERSONAL_DATA.nameFa} — Digital Studio`,
    locale: "fa_IR",
    type: "website",
  },
};

export default function WebAppServicePage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "طراحی وب‌اپلیکیشن‌های اختصاصی و سیستم‌های اتوماسیون",
    "serviceType": "Full-Stack Web Application & SaaS Development",
    "provider": {
      "@type": "Person",
      "name": PERSONAL_DATA.nameFa,
      "url": SITE_URL,
    },
    "description":
      "مهندسی سامانه‌های تحت وب اختصاصی، نرم‌افزارهای ابری SaaS و داشبوردهای مانیتورینگ عملکرد بالا با Next.js و NestJS.",
    "areaServed": "Global",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <WebAppShowcaseClient />
          <div className="mt-16 pt-12 border-t border-[var(--border)]">
            <RelatedArticles
              slugs={[
                "b2b-industrial-portals-din-calculators-architecture",
                "interactive-web-tools-lead-generation-guide",
              ]}
            />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
