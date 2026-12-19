"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { PERSONAL_DATA } from "@/lib/constants";
import { FiSun, FiMoon, FiChevronDown, FiX, FiMenu, FiDownload } from "react-icons/fi";
import Link from "next/link";
import ScrollProgress from "@/components/ScrollProgress";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";

interface HeaderProps {
  lang?: "fa" | "en";
  setLang?: (lang: "fa" | "en") => void;
  theme?: "dark" | "light";
  setTheme?: (theme: "dark" | "light") => void;
}

export default function Header({
  lang: propLang,
  setLang: propSetLang,
  theme: propTheme,
  setTheme: propSetTheme,
}: HeaderProps) {
  const context = useThemeLanguage();

  const lang = propLang ?? context.lang;
  const theme = propTheme ?? context.theme;

  const handleToggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    if (propSetTheme) {
      propSetTheme(next);
    } else {
      context.setTheme(next);
    }
  };

  const handleToggleLang = () => {
    const next = lang === "fa" ? "en" : "fa";
    if (propSetLang) {
      propSetLang(next);
    } else {
      context.setLang(next);
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isDemosOpen, setIsDemosOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDemosOpen(false);
      }
    };
    if (isDemosOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDemosOpen]);

  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setIsDemosOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/", labelFa: "خانه", labelEn: "Home" },
    { href: "/services", labelFa: "خدمات", labelEn: "Services" },
    { href: "/case-studies", labelFa: "پروژه‌ها", labelEn: "Projects" },
    { href: "/about", labelFa: "درباره", labelEn: "About" },
    { href: "/estimator", labelFa: "برآورد", labelEn: "Estimator" },
    { href: "/blog", labelFa: "وبلاگ", labelEn: "Blog" },
  ];

  return (
    <>
            <ScrollProgress />

      <header
        className="sticky top-0 z-50 w-full backdrop-blur-xl border-b transition-colors duration-300"
        style={{
          backgroundColor: theme === "dark" ? "rgba(9, 10, 15, 0.85)" : "rgba(248, 250, 252, 0.88)",
          borderColor: "var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
          >
            <div className="relative w-10 h-10 flex-shrink-0">
              <div className="w-full h-full rounded-full p-0.5 border border-[var(--border)] group-hover:border-[var(--accent)] transition-colors overflow-hidden bg-transparent">
                <Image
                  src="/avatar-cobalt.webp"
                  alt=""
                  width={40}
                  height={40}
                  sizes="40px"
                  priority
                  className="w-full h-full object-contain rounded-full group-hover:scale-105 transition-transform"
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[var(--pop)] ring-2 ring-[var(--bg-surface)]"></span>
            </div>
            <div className="flex flex-col text-start whitespace-nowrap">
              <span className="text-base xl:text-lg font-black tracking-tight leading-tight" style={{ color: "var(--text-primary)" }}>
                {lang === "fa" ? PERSONAL_DATA.nameFa : PERSONAL_DATA.nameEn}
              </span>
              <span className="text-[11px] font-medium leading-tight" style={{ color: "var(--accent)" }}>
                {lang === "fa" ? "توسعه‌دهنده وب & سئو نوین" : "Full-Stack & Modern SEO"}
              </span>
            </div>
          </Link>

                    <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="text-[13px] font-medium transition-colors hover:text-[var(--accent)] whitespace-nowrap"
                style={{ color: "var(--text-secondary)" }}
              >
                {lang === "fa" ? link.labelFa : link.labelEn}
              </Link>
            ))}

                        <div className="relative shrink-0" ref={dropdownRef}>
              <button
                onClick={() => setIsDemosOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs font-bold hover:border-[var(--text-secondary)] active:scale-95 transition-all select-none cursor-pointer whitespace-nowrap"
                aria-expanded={isDemosOpen}
              >
                <span className="w-2 h-2 rounded-full bg-[var(--pop)] animate-pulse shrink-0" />
                <span>{lang === "fa" ? "دموهای زنده" : "Live Demos"}</span>
                <FiChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                    isDemosOpen ? "rotate-180 text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                  }`}
                />
              </button>

              {isDemosOpen && (
                <div
                  className="absolute top-full right-0 rtl:right-0 ltr:left-0 mt-2 w-64 p-2 rounded-2xl border shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200 z-50"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <Link
                    href="/services/corporate"
                    prefetch={false}
                    onClick={() => setIsDemosOpen(false)}
                    className="block p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors text-start"
                  >
                    <span className="block text-xs font-bold text-[var(--text-primary)]">
                      {lang === "fa" ? "سایت شرکتی & کلینیک" : "Corporate & Clinic"}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {lang === "fa" ? "دمو با ۳ تم + رزرو نوبت" : "3 Themes + Appointment"}
                    </span>
                  </Link>

                  <Link
                    href="/services/ecommerce"
                    prefetch={false}
                    onClick={() => setIsDemosOpen(false)}
                    className="block p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors text-start"
                  >
                    <span className="block text-xs font-bold text-[var(--text-primary)]">
                      {lang === "fa" ? "فروشگاه آنلاین پرسرعت" : "Headless E-Commerce"}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {lang === "fa" ? "سبد خرید اسلایدی بدون رفرش" : "Slide-over instant cart"}
                    </span>
                  </Link>

                  <Link
                    href="/services/web-app"
                    prefetch={false}
                    onClick={() => setIsDemosOpen(false)}
                    className="block p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors text-start"
                  >
                    <span className="block text-xs font-bold text-[var(--text-primary)]">
                      {lang === "fa" ? "وب‌اپلیکیشن & داشبورد" : "Web App & Dashboard"}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {lang === "fa" ? "داشبورد لایو با تاخیر ۴۲ms" : "42ms low latency dashboard"}
                    </span>
                  </Link>

                  <Link
                    href="/services/speed-optimization"
                    prefetch={false}
                    onClick={() => setIsDemosOpen(false)}
                    className="block p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors text-start"
                  >
                    <span className="block text-xs font-bold text-[var(--pop)]">
                      {lang === "fa" ? "افزایش سرعت سایت (PageSpeed 100)" : "Speed Optimization (100)"}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {lang === "fa" ? "لود زیر ۰.۸ ثانیه و رفع کندی" : "Sub-second load & Core Web Vitals"}
                    </span>
                  </Link>

                  <Link
                    href="/services/telegram-bots-ai"
                    prefetch={false}
                    onClick={() => setIsDemosOpen(false)}
                    className="block p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors text-start"
                  >
                    <span className="block text-xs font-bold text-[var(--text-primary)]">
                      {lang === "fa" ? "ربات تلگرام & اتوماسیون AI" : "Telegram Bot & AI Automation"}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {lang === "fa" ? "ربات‌های هوشمند و اتوماسیون اداری" : "Custom bots & smart workflows"}
                    </span>
                  </Link>

                  <Link
                    href="/services/mobile-apps"
                    prefetch={false}
                    onClick={() => setIsDemosOpen(false)}
                    className="block p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors text-start"
                  >
                    <span className="block text-xs font-bold text-[var(--text-primary)]">
                      {lang === "fa" ? "اپلیکیشن موبایل (اندروید/iOS)" : "Mobile Apps (Android/iOS)"}
                    </span>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {lang === "fa" ? "PWA فوق‌سریع و React Native" : "Ultra-fast PWA & Native feel"}
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </nav>

                    <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              onClick={handleToggleTheme}
              className="p-2 rounded-xl border transition-all hover:border-[var(--accent)] hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer shrink-0"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
              title={theme === "dark" ? (lang === "fa" ? "سوییچ به حالت روشن" : "Switch to light theme") : (lang === "fa" ? "سوییچ به حالت تاریک" : "Switch to dark theme")}
              aria-label={theme === "dark" ? (lang === "fa" ? "سوییچ به حالت روشن" : "Switch to light theme") : (lang === "fa" ? "سوییچ به حالت تاریک" : "Switch to dark theme")}
            >
              {theme === "dark" ? (
                <FiSun className="w-4 h-4 text-amber-300" />
              ) : (
                <FiMoon className="w-4 h-4 text-zinc-800" />
              )}
            </button>

            <button
              onClick={handleToggleLang}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border transition-all hover:border-[var(--accent)] hover:scale-105 active:scale-95 cursor-pointer font-mono whitespace-nowrap shrink-0"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-secondary)",
              }}
              aria-label={lang === "fa" ? "EN - Switch to English" : "FA - تغییر زبان به فارسی"}
            >
              {lang === "fa" ? "EN" : "FA"}
            </button>
            
            <a
              href="/Arad-Vafaee-Resume.pdf"
              download="Arad-Vafaee-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl border transition-all hover:scale-105 active:scale-95 cursor-pointer font-mono whitespace-nowrap shrink-0"
              style={{
                borderColor: "var(--pop-border)",
                backgroundColor: "var(--pop-soft)",
                color: "var(--pop)",
              }}
              title={lang === "fa" ? "دانلود نسخه رسمی PDF رزومه آراد وفایی" : "Download Official PDF Resume"}
            >
              <FiDownload className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === "fa" ? "رزومه PDF" : "Resume"}</span>
            </a>

            <Link
              href="/contact"
              prefetch={false}
              className="px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              {lang === "fa" ? "شروع پروژه" : "Book Project"}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              onClick={handleToggleTheme}
              className="p-2.5 rounded-xl border cursor-pointer active:scale-90 transition-transform"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
              aria-label={theme === "dark" ? (lang === "fa" ? "سوییچ به حالت روشن" : "Switch to light theme") : (lang === "fa" ? "سوییچ به حالت تاریک" : "Switch to dark theme")}
            >
              {theme === "dark" ? (
                <FiSun className="w-4 h-4 text-amber-300" />
              ) : (
                <FiMoon className="w-4 h-4 text-zinc-800" />
              )}
            </button>

            <button
              onClick={handleToggleLang}
              className="px-2.5 py-1.5 text-xs font-bold rounded-xl border cursor-pointer active:scale-90 transition-transform font-mono"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-secondary)",
              }}
              aria-label={lang === "fa" ? "EN - Switch to English" : "FA - تغییر زبان به فارسی"}
            >
              {lang === "fa" ? "EN" : "FA"}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] active:scale-90 transition-transform cursor-pointer"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
              aria-label={
                isOpen
                  ? lang === "fa" ? "بستن منو" : "Close menu"
                  : lang === "fa" ? "باز کردن منو" : "Open menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <FiX className="w-5 h-5 text-rose-400" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

            {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        className={`lg:hidden fixed inset-x-0 top-20 z-50 border-b shadow-2xl transition-all duration-300 ease-out ${
          isOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-4 invisible pointer-events-none"
        }`}
        style={{
          backgroundColor: theme === "dark" ? "rgba(17, 20, 31, 0.98)" : "rgba(255, 255, 255, 0.98)",
          borderColor: "var(--border)",
          backdropFilter: "blur(24px)",
        }}
      >
        <div className="flex flex-col gap-3.5 px-6 pt-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] max-h-[75vh] overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              onClick={() => setIsOpen(false)}
              className="text-base font-semibold py-1.5 transition-colors hover:text-[var(--accent)] flex items-center justify-between border-b border-[var(--border)]/30"
              style={{ color: "var(--text-primary)" }}
            >
              <span>{lang === "fa" ? link.labelFa : link.labelEn}</span>
              <span className="text-xs text-[var(--text-muted)]">←</span>
            </Link>
          ))}

                    <div className="pt-2 flex flex-col gap-2">
            <span className="text-xs font-bold text-[var(--accent)] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--pop)] animate-pulse" />
              {lang === "fa" ? "دموهای زنده با ۳ تم اختصاصی:" : "Live Demos (3 Switchable Themes):"}
            </span>
            
            <div className="grid grid-cols-1 gap-2 mt-1">
              <Link
                href="/services/corporate"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--accent)] transition-all flex flex-col"
              >
                <span className="font-bold">{lang === "fa" ? "سایت شرکتی و کلینیک زیبایی" : "Corporate & Clinic Web"}</span>
                <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">{lang === "fa" ? "۳ تم + سیستم رزرواسیون آنلاین" : "3 Themes + Appointment"}</span>
              </Link>
              
              <Link
                href="/services/ecommerce"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--accent)] transition-all flex flex-col"
              >
                <span className="font-bold">{lang === "fa" ? "فروشگاه آنلاین پرسرعت" : "Headless E-Commerce"}</span>
                <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">{lang === "fa" ? "سبد خرید اسلایدی بدون رفرش" : "Slide-over instant cart"}</span>
              </Link>

              <Link
                href="/services/web-app"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--accent)] transition-all flex flex-col"
              >
                <span className="font-bold">{lang === "fa" ? "وب‌اپلیکیشن و اتوماسیون" : "Web App & Dashboard"}</span>
                <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">{lang === "fa" ? "داشبورد بلادرنگ با پاسخ ۴۲ms" : "42ms low latency dashboard"}</span>
              </Link>

              <Link
                href="/services/speed-optimization"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--accent)] transition-all flex flex-col"
              >
                <span className="font-bold text-[var(--pop)]">{lang === "fa" ? "افزایش سرعت سایت (PageSpeed 100)" : "Speed Optimization (100)"}</span>
                <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">{lang === "fa" ? "لود زیر ۰.۸ ثانیه و رفع کندی" : "Sub-second load & Core Web Vitals"}</span>
              </Link>

              <Link
                href="/services/telegram-bots-ai"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--accent)] transition-all flex flex-col"
              >
                <span className="font-bold">{lang === "fa" ? "ربات تلگرام & اتوماسیون AI" : "Telegram Bot & AI Automation"}</span>
                <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">{lang === "fa" ? "ربات‌های هوشمند و اتوماسیون اداری" : "Custom bots & smart workflows"}</span>
              </Link>

              <Link
                href="/services/mobile-apps"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--accent)] transition-all flex flex-col"
              >
                <span className="font-bold">{lang === "fa" ? "اپلیکیشن موبایل (اندروید/iOS)" : "Mobile Apps (Android/iOS)"}</span>
                <span className="text-[10px] text-[var(--text-secondary)] mt-0.5">{lang === "fa" ? "PWA فوق‌سریع و React Native" : "Ultra-fast PWA & Native feel"}</span>
              </Link>
            </div>
          </div>

          <a
            href="/Arad-Vafaee-Resume.pdf"
            download="Arad-Vafaee-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-2.5 text-xs font-bold rounded-xl border flex items-center justify-center gap-2 active:scale-95 transition-all mt-2"
            style={{
              borderColor: "var(--pop-border)",
              backgroundColor: "var(--pop-soft)",
              color: "var(--pop)",
            }}
          >
            <FiDownload className="w-4 h-4" />
            <span>{lang === "fa" ? "دانلود رزومه رسمی آراد وفایی (PDF)" : "Download Official Resume (PDF)"}</span>
          </a>

          <Link
            href="/contact"
            prefetch={false}
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full text-center py-3 text-sm font-extrabold rounded-xl shadow-lg transition-all active:scale-95"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            {lang === "fa" ? "شروع پروژه و استعلام قیمت" : "Start Project & Get Quote"}
          </Link>
        </div>
      </div>
    </>
  );
}