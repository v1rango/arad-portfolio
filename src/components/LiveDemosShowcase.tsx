"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCpu,
  FiLayers,
  FiLayout,
  FiMessageCircle,
  FiShoppingBag,
  FiSmartphone,
  FiZap,
} from "react-icons/fi";

interface LiveDemosShowcaseProps {
  lang: "fa" | "en";
}

interface DemoItem {
  id: string;
  code: string;
  href: string;
  routeLabel: string;
  badgeFa: string;
  badgeEn: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  metricFa: string;
  metricEn: string;
  tone: "pop" | "iris" | "mint";
  accent?: boolean;
  icon: "corporate" | "ecommerce" | "webapp" | "speed" | "telegram" | "mobile";
}

const toneVars = {
  pop: { color: "var(--pop)", soft: "var(--pop-soft)", border: "var(--pop-border)" },
  iris: { color: "var(--iris)", soft: "var(--iris-soft)", border: "var(--iris-border)" },
  mint: { color: "var(--mint)", soft: "var(--mint-soft)", border: "var(--mint-border)" },
};

const LIVE_DEMOS: DemoItem[] = [
  {
    id: "corporate",
    code: "DEMO//01",
    href: "/services/corporate",
    routeLabel: "/services/corporate",
    badgeFa: "۳ تم + رزرو نوبت",
    badgeEn: "3 THEMES • BOOKING",
    titleFa: "سایت شرکتی & کلینیک لوکس",
    titleEn: "Corporate & Luxury Clinic",
    descFa: "تغییر آنی تم بصری، سیستم رزرواسیون نوبت بدون رفرش و ساختار حرفه‌ای برای جذب لید.",
    descEn: "Instant theme switching, frictionless appointment booking, and executive conversion layout.",
    metricFa: "لود زیر ۰.۸ ثانیه",
    metricEn: "< 0.8s Load",
    tone: "pop",
    icon: "corporate",
  },
  {
    id: "ecommerce",
    code: "DEMO//02",
    href: "/services/ecommerce",
    routeLabel: "/services/ecommerce",
    badgeFa: "سبد خرید اسلایدی",
    badgeEn: "HEADLESS COMMERCE",
    titleFa: "فروشگاه آنلاین پرسرعت",
    titleEn: "Headless E-Commerce",
    descFa: "فیلتر آنی محصولات، سبد خرید اسلایدی بدون رفرش صفحه و تسویه‌حساب روان روی موبایل.",
    descEn: "Instant product filtering, zero-refresh slide-over cart, and ultra-smooth mobile checkout.",
    metricFa: "پاسخ‌دهی ۶۰ms",
    metricEn: "60ms Response",
    tone: "iris",
    icon: "ecommerce",
  },
  {
    id: "webapp",
    code: "DEMO//03",
    href: "/services/web-app",
    routeLabel: "/services/web-app",
    badgeFa: "داشبورد لایو",
    badgeEn: "REAL-TIME APP",
    titleFa: "وب‌اپلیکیشن & داشبورد سازمانی",
    titleEn: "Web App & Live Dashboard",
    descFa: "مانیتورینگ لحظه‌ای شاخص‌ها، نمودارهای زنده و معماری امن برای هزاران کاربر هم‌زمان.",
    descEn: "Live telemetry dashboards, real-time analytics feeds, and scalable multi-user architecture.",
    metricFa: "تاخیر ۴۲ms",
    metricEn: "42ms Latency",
    tone: "pop",
    icon: "webapp",
  },
  {
    id: "speed",
    code: "DEMO//04",
    href: "/services/speed-optimization",
    routeLabel: "/services/speed-optimization",
    badgeFa: "PageSpeed 100",
    badgeEn: "LIGHTHOUSE 100",
    titleFa: "افزایش سرعت سایت & رفع کندی",
    titleEn: "Speed Rescue & Core Web Vitals",
    descFa: "مقایسه زنده قبل و بعد بهینه‌سازی، حذف کدهای مسدودکننده و رسیدن به نمره سبز ۱۰۰ گوگل.",
    descEn: "Before/after speed diagnostics, render-blocking removal, and verified 100/100 Core Web Vitals.",
    metricFa: "امتیاز ۱۰۰ / ۱۰۰",
    metricEn: "100 / 100 Score",
    tone: "mint",
    accent: true,
    icon: "speed",
  },
  {
    id: "telegram",
    code: "DEMO//05",
    href: "/services/telegram-bots-ai",
    routeLabel: "/services/telegram-bots-ai",
    badgeFa: "هوش مصنوعی + تلگرام",
    badgeEn: "AI AUTOMATION",
    titleFa: "ربات تلگرام & اتوماسیون هوشمند",
    titleEn: "Telegram Bot & AI Automation",
    descFa: "دستیار خودکار متصل به دیتابیس سایت، صدور فاکتور لحظه‌ای و پاسخ‌گویی ۲۴/۷ با LLM.",
    descEn: "Database-synced bots with instant invoicing, smart notifications, and 24/7 LLM support.",
    metricFa: "پاسخ‌گویی ۲۴/۷",
    metricEn: "24/7 Automated",
    tone: "iris",
    icon: "telegram",
  },
  {
    id: "mobile",
    code: "DEMO//06",
    href: "/services/mobile-apps",
    routeLabel: "/services/mobile-apps",
    badgeFa: "PWA • اندروید/iOS",
    badgeEn: "CROSS-PLATFORM",
    titleFa: "اپلیکیشن موبایل پیش‌رونده (PWA)",
    titleEn: "Mobile Apps & Native PWA",
    descFa: "نصب مستقیم روی گوشی بدون استور، اجرای آفلاین، نوتیفیکیشن آنی و تجربه ۶۰ فریم.",
    descEn: "One-tap install without app stores, offline mode, push notifications, and 60 FPS gestures.",
    metricFa: "۶۰ فریم موبایل",
    metricEn: "60 FPS Mobile",
    tone: "mint",
    icon: "mobile",
  },
];

const REAL_CASE_STUDIES = [
  {
    href: "/case-studies/arad-gallery",
    labelFa: "گالری آراد",
    labelEn: "Arad Gallery",
    metricFa: "رتبه ۱ گوگل · ۱۲ ساعت",
    metricEn: "#1 Google · 12h",
  },
  {
    href: "/case-studies/ironfit-gym",
    labelFa: "آیرون فیت",
    labelEn: "IronFit Gym",
    metricFa: "لود ۰.۶۸ ثانیه",
    metricEn: "0.68s Load",
  },
  {
    href: "/case-studies/dorsa-dental-clinic",
    labelFa: "کلینیک دُرسا",
    labelEn: "Dorsa Dental",
    metricFa: "+۶۰٪ نوبت آنلاین",
    metricEn: "+60% Bookings",
  },
  {
    href: "/case-studies/aria-jahan-steel",
    labelFa: "جهان فولاد آریا",
    labelEn: "Aria Jahan Steel",
    metricFa: "محاسبه زیر ۱۰ms",
    metricEn: "<10ms Calc",
  },
];

const iconMap = {
  corporate: FiLayout,
  ecommerce: FiShoppingBag,
  webapp: FiCpu,
  speed: FiZap,
  telegram: FiMessageCircle,
  mobile: FiSmartphone,
};

function DemoMiniPreview({ id, isFa }: { id: DemoItem["id"]; isFa: boolean }) {
  const [corporateTheme, setCorporateTheme] = useState<0 | 1 | 2>(0);
  const [cartCount, setCartCount] = useState(2);

  if (id === "corporate") {
    const palettes = [
      { dot: "#4d7cff", bar: "rgba(77,124,255,0.22)", border: "rgba(77,124,255,0.45)", label: "OBS" },
      { dot: "#10b981", bar: "rgba(16,185,129,0.22)", border: "rgba(16,185,129,0.45)", label: "MED" },
      { dot: "#d4af37", bar: "rgba(212,175,55,0.22)", border: "rgba(212,175,55,0.45)", label: "LUX" },
    ];
    const active = palettes[corporateTheme];
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {palettes.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCorporateTheme(idx as 0 | 1 | 2);
                }}
                aria-label={`Theme ${p.label}`}
                className="px-2 py-0.5 rounded-full text-[9px] font-mono border transition-transform hover:scale-105 cursor-pointer"
                style={{
                  backgroundColor: idx === corporateTheme ? p.bar : "transparent",
                  borderColor: idx === corporateTheme ? p.border : "var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1 rtl:mr-0 rtl:ml-1 align-middle"
                  style={{ backgroundColor: p.dot }}
                />
                {p.label}
              </button>
            ))}
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)]">
            {isFa ? "رزرو آنلاین" : "LIVE BOOKING"}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {["10:00", "14:30", "18:00"].map((slot, idx) => (
            <div
              key={slot}
              className="rounded-lg py-2 text-center font-mono text-[10px] border transition-colors"
              style={{
                borderColor: idx === 1 ? active.border : "var(--border)",
                backgroundColor: idx === 1 ? active.bar : "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            >
              {slot}
            </div>
          ))}
        </div>

        <div
          className="h-2 rounded-full overflow-hidden border border-[var(--border)] bg-[var(--bg-surface)]"
        >
          <div
            className="h-full w-2/3 rounded-full transition-all duration-300"
            style={{ backgroundColor: active.dot }}
          />
        </div>
      </div>
    );
  }

  if (id === "ecommerce") {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono text-[var(--text-secondary)]">
            {isFa ? "کاتالوگ سریع" : "INSTANT CATALOG"}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono border border-[var(--iris-border)] bg-[var(--iris-soft)] text-[var(--iris)]">
            <FiShoppingBag className="w-2.5 h-2.5" />
            <span>{cartCount}</span>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            { name: isFa ? "کیت مینیمال" : "Minimal Kit", price: "2.4M" },
            { name: isFa ? "پک حرفه‌ای" : "Pro Bundle", price: "4.8M" },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-xl p-2.5 border border-[var(--border)] bg-[var(--bg-surface)] flex flex-col gap-1.5"
            >
              <div className="h-6 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)]/60 flex items-center justify-center font-mono text-[9px] text-[var(--text-muted)]">
                WEBP • 12KB
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-[var(--text-primary)] truncate">{item.name}</span>
                <span className="font-mono text-[9px] text-[var(--text-secondary)]">{item.price}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCartCount((c) => (c >= 9 ? 1 : c + 1));
                }}
                className="w-full py-1 rounded-md text-[9px] font-mono border border-[var(--border)] hover:border-[var(--pop-border)] hover:bg-[var(--pop-soft)] text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {isFa ? "+ افزودن" : "+ Add"}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "webapp") {
    const bars = [48, 72, 58, 92, 68, 86, 62, 96, 78, 88];
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono text-[var(--text-secondary)]">
              LIVE_STREAM
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold text-[var(--pop)]">42ms RTT</span>
        </div>

        <div className="flex items-end gap-1.5 h-16 px-1 pt-2 border-b border-[var(--border)]">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm demo-bar-pulse"
              style={{
                height: `${h}%`,
                backgroundColor: i === 7 || i === 3 ? "var(--pop)" : "var(--text-muted)",
                opacity: i === 7 || i === 3 ? 0.95 : 0.35,
                animationDelay: `${i * 180}ms`,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[var(--text-muted)] pt-1.5">
          <span>UPTIME 99.98%</span>
          <span>RPS 1.4K</span>
        </div>
      </div>
    );
  }

  if (id === "speed") {
    return (
      <div className="w-full h-full p-4 flex items-center justify-center gap-5">
        <div className="relative w-20 h-20 shrink-0">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90" aria-hidden="true">
            <circle
              cx="40"
              cy="40"
              r="33"
              fill="none"
              stroke="var(--border)"
              strokeWidth="6"
            />
            <circle
              cx="40"
              cy="40"
              r="33"
              fill="none"
              stroke="#10b981"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="207.3"
              strokeDashoffset="0"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-black font-mono text-emerald-400 leading-none">100</span>
            <span className="text-[8px] font-mono text-[var(--text-muted)] mt-0.5">SCORE</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 text-[10px] font-mono min-w-0">
          <div className="flex items-center justify-between gap-3 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-surface)]">
            <span className="text-[var(--text-muted)]">LCP</span>
            <span className="text-emerald-400 font-bold">0.6s</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-surface)]">
            <span className="text-[var(--text-muted)]">CLS</span>
            <span className="text-emerald-400 font-bold">0.00</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-surface)]">
            <span className="text-[var(--text-muted)]">TBT</span>
            <span className="text-emerald-400 font-bold">0ms</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "telegram") {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-center gap-2 text-[10px]">
        <div className="self-start max-w-[82%] px-3 py-1.5 rounded-2xl rounded-tl-sm bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)]">
          {isFa ? "قیمت پکیج فروشگاهی چقدره؟" : "Quote for e-commerce store?"}
        </div>
        <div className="self-end max-w-[88%] px-3 py-1.5 rounded-2xl rounded-tr-sm bg-[var(--iris-soft)] border border-[var(--iris-border)] text-[var(--text-primary)] flex items-center gap-1.5">
          <FiCheck className="w-3 h-3 text-[var(--iris)] shrink-0" />
          <span className="truncate">
            {isFa ? "پیش‌فاکتور خودکار صادر شد" : "Auto-invoice dispatched"}
          </span>
        </div>
        <div className="self-start px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[9px] font-mono text-[var(--text-muted)] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--iris)] animate-pulse" />
          <span>LLM • DB SYNC ACTIVE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-3 flex items-center justify-center">
      <div className="w-28 h-28 rounded-2xl border-2 border-[var(--border-hover)] bg-[var(--bg-surface)] p-2 flex flex-col justify-between shadow-lg relative">
        <div className="w-8 h-1 rounded-full bg-[var(--border-hover)] mx-auto" />
        <div className="space-y-1.5">
          <div className="px-2 py-1 rounded-lg bg-[var(--pop-soft)] border border-[var(--pop-border)] text-[8px] font-mono text-[var(--pop)] text-center">
            {isFa ? "نصب با ۱ کلیک" : "INSTALL PWA"}
          </div>
          <div className="flex items-center justify-between px-1.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)] text-[8px] font-mono text-[var(--text-secondary)]">
            <span>OFFLINE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          </div>
        </div>
        <div className="flex items-center justify-around pt-1 border-t border-[var(--border)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--pop)]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]/40" />
        </div>
      </div>
    </div>
  );
}

export default function LiveDemosShowcase({ lang }: LiveDemosShowcaseProps) {
  const isFa = lang === "fa";

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-x-clip"
    >
      <div
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--border-hover)] to-transparent scroll-divider-draw"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 scroll-heading-reveal">
          <div className="telemetry-pill mb-3">
            <span className="w-2 h-2 rounded-full bg-[var(--pop)] animate-pulse" />
            <FiLayers className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>
              {isFa
                ? "آزمایشگاه تعاملی • ۶ دموی زنده"
                : "INTERACTIVE_LAB // 6_LIVE_DEMOS"}
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {isFa
              ? "دموهای زنده را همین‌جا تست کنید"
              : "Test Live Interactive Demos"}
          </h2>
          <p className="text-xs sm:text-sm max-w-2xl mx-auto mt-2.5 text-[var(--text-secondary)]">
            {isFa
              ? "به‌جای اسکرین‌شات ثابت، وارد هر دمو شوید و سرعت، طراحی و تجربه کاربری واقعی را خودتان لمس کنید."
              : "Skip static screenshots — launch each live build to experience real speed, design, and interaction."}
          </p>
        </div>

        <div className="scroll-perspective grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {LIVE_DEMOS.map((demo, index) => {
            const Icon = iconMap[demo.icon];
            const tone = toneVars[demo.tone];
            const isAlt = index % 2 === 1;

            return (
              <Link
                key={demo.id}
                href={demo.href}
                prefetch={false}
                onMouseMove={handleMouseMove}
                style={{ "--spot-color": tone.soft } as React.CSSProperties}
                className={`architectural-card spotlight-card p-5 sm:p-6 flex flex-col justify-between group relative ${
                  isAlt ? "scroll-3d-card-alt" : "scroll-3d-card"
                } ${demo.accent ? "border-[var(--mint-border)]" : ""}`}
              >
                <span className="cad-corner-tl" style={{ color: tone.color }} aria-hidden="true">+</span>
                <span className="cad-corner-tr font-mono" aria-hidden="true">
                  {demo.code}
                </span>

                <div
                  className="absolute -bottom-5 -right-1 text-7xl font-mono font-black select-none pointer-events-none opacity-[0.05] scroll-watermark-parallax"
                  style={{ color: tone.color }}
                  aria-hidden="true"
                >
                  {`0${index + 1}`}
                </div>

                <div>
                  <div className="scroll-mask-reveal relative mt-4 mb-5 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)]">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--border)] bg-[var(--bg-surface)] text-[9px] text-[var(--text-muted)] font-mono">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 inline-block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/20 inline-block" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/20 inline-block" />
                      </div>
                      <span className="ltr truncate">{demo.routeLabel}</span>
                    </div>

                    <div className="h-36 sm:h-40 w-full flex items-center justify-center">
                      <DemoMiniPreview id={demo.id} isFa={isFa} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border transition-colors"
                      style={{
                        borderColor: tone.border,
                        backgroundColor: tone.soft,
                        color: tone.color,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border"
                      style={{
                        borderColor: tone.border,
                        backgroundColor: tone.soft,
                        color: tone.color,
                      }}
                    >
                      {isFa ? demo.badgeFa : demo.badgeEn}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] mb-2 transition-colors">
                    {isFa ? demo.titleFa : demo.titleEn}
                  </h3>

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] mb-5">
                    {isFa ? demo.descFa : demo.descEn}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3.5 border-t border-[var(--border)] text-xs relative z-10">
                  <span className="font-mono text-[11px] font-bold text-[var(--text-secondary)] flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: tone.color }}
                    />
                    {isFa ? demo.metricFa : demo.metricEn}
                  </span>

                  <span
                    className="inline-flex items-center gap-1 font-bold transition-transform duration-200 group-hover:opacity-90"
                    style={{ color: tone.color }}
                  >
                    <span>{isFa ? "اجرای دمو" : "Launch Demo"}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 architectural-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 scroll-strip-reveal">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-xs font-bold text-[var(--text-primary)]">
              {isFa ? "نتایج واقعی در پروژه‌ها:" : "Verified Case Studies:"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REAL_CASE_STUDIES.map((cs) => (
              <Link
                key={cs.href}
                href={cs.href}
                prefetch={false}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--pop-border)] transition-colors text-[11px]"
              >
                <span className="font-bold text-[var(--text-primary)]">
                  {isFa ? cs.labelFa : cs.labelEn}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {isFa ? cs.metricFa : cs.metricEn}
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/case-studies"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs font-bold shrink-0 text-[var(--pop)] hover:opacity-80 transition-opacity"
          >
            <span>{isFa ? "همه گزارش‌ها" : "All Reports"}</span>
            {isFa ? (
              <FiArrowLeft className="w-3.5 h-3.5" />
            ) : (
              <FiArrowRight className="w-3.5 h-3.5" />
            )}
          </Link>
        </div>
      </div>
    </section>
  );
}
