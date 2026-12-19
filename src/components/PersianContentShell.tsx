"use client";

import { FiGlobe } from "react-icons/fi";
import { useThemeLanguage } from "@/context/ThemeLanguageContext";

interface PersianContentShellProps {
  children: React.ReactNode;
  className?: string;
}

export default function PersianContentShell({
  children,
  className = "",
}: PersianContentShellProps) {
  const { lang, setLang } = useThemeLanguage();

  return (
    <main dir="rtl" lang="fa" className={className}>
      {lang === "en" && (
        <div
          dir="ltr"
          lang="en"
          className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]"
        >
          <div className="flex items-center gap-2">
            <FiGlobe className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
            <span>
              This detailed technical guide is currently published in Persian. Reading direction is preserved for accuracy.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLang("fa")}
            className="shrink-0 rounded-lg border border-[var(--border-hover)] bg-[var(--bg-elevated)] px-3 py-1.5 font-semibold text-[var(--text-primary)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Switch UI to فارسی
          </button>
        </div>
      )}
      {children}
    </main>
  );
}
