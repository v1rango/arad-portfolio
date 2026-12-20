import { Metadata } from "next";
import CorporateShowcaseClient from "@/components/demos/CorporateShowcaseClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RelatedArticles from "@/components/RelatedArticles";
import { SITE_URL, PERSONAL_DATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "طراحی سایت شرکتی و کلینیک (۳ دموی زنده) | آراد وفایی",
  description:
    "دموی تعاملی سایت شرکتی و کلینیک زیبایی با ۳ تم لوکس. لود زیر ۰.۸ ثانیه، نوبت‌دهی آنلاین بدون رفرش و سئوی AEO/GEO با نمره ۱۰۰ گوگل.",
  alternates: {
    canonical: `${SITE_URL}/services/corporate`,
  },
  openGraph: {
    title: "طراحی سایت شرکتی و کلینیک (۳ دموی زنده) | آراد وفایی",
    description:
      "دموی تعاملی سایت شرکتی و کلینیک زیبایی با ۳ تم اختصاصی، نوبت‌دهی آنلاین بدون رفرش و سرعت خیره‌کننده Next.js 16.",
    url: `${SITE_URL}/services/corporate`,
    siteName: `${PERSONAL_DATA.nameFa} — Digital Studio`,
    locale: "fa_IR",
    type: "website",
  },
};

export default function CorporateServicePage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "طراحی وب‌سایت‌های شرکتی و کلینیک‌های تخصصی",
    "serviceType": "Corporate Web Design & Medical Clinic Platforms",
    "provider": {
      "@type": "Person",
      "name": PERSONAL_DATA.nameFa,
      "url": SITE_URL,
    },
    "description":
      "توسعه وب‌سایت‌های فوق‌سریع و لوکس شرکتی با Next.js 16، سیستم نوبت‌دهی بدون رفرش و سئوی ساختاریافته برای جذب مشتریان سطح بالا.",
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "پکیج‌های وب‌سایت شرکتی",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "طراحی سایت کلینیک زیبایی با رزرواسیون آنلاین",
          "priceCurrency": "IRR",
        },
        {
          "@type": "Offer",
          "name": "طراحی پورتال شرکتی و هلدینگ بین‌المللی",
          "priceCurrency": "IRR",
        },
      ],
    },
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
          <CorporateShowcaseClient />
          <div className="mt-16 pt-12 border-t border-[var(--border)]">
            <RelatedArticles
              slugs={[
                "nextjs-vs-wordpress-custom-web-development",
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
