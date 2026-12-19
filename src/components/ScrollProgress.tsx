"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [useJsFallback, setUseJsFallback] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    
    if (typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }

    let ticking = false;

    const updateScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    
    const timer = setTimeout(() => {
      setUseJsFallback(true);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }, 1000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className={`h-full ${
          useJsFallback ? "transition-all duration-75 ease-out" : "css-scroll-progress w-full"
        }`}
        style={{
          backgroundColor: "var(--pop)",
          boxShadow: "0 0 12px var(--pop-border)",
          ...(useJsFallback ? { width: `${scrollProgress}%` } : {}),
        }}
      />
    </div>
  );
}

