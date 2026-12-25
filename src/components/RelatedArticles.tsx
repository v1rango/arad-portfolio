import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { FiArrowLeft, FiArrowRight, FiClock } from "react-icons/fi";

interface RelatedArticlesProps {
  slugs?: string[];
  lang?: "fa" | "en";
  compact?: boolean;
  headingFa?: string;
  headingEn?: string;
  subheadingFa?: string;
  subheadingEn?: string;
}

export default function RelatedArticles({
  slugs,
  lang = "fa",
  compact = false,
  headingFa = "مقالات تخصصی مرتبط",
  headingEn = "Latest Engineering Articles",
  subheadingFa = "راهنماهای فنی و تجربه‌های واقعی برای تصمیم‌گیری دقیق‌تر",
  subheadingEn = "Technical deep dives on Next.js 16, performance, AI automation, and modern SEO",
}: RelatedArticlesProps) {
  const isFa = lang === "fa";
  const ordered = [...BLOG_POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  const posts = slugs?.length
    ? slugs
        .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
        .filter((p): p is (typeof BLOG_POSTS)[number] => Boolean(p))
    : ordered;

  if (posts.length === 0) return null;

  return (
    <section
      className={compact ? "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12" : "w-full"}
      dir={isFa ? "rtl" : "ltr"}
      aria-label={isFa ? headingFa : headingEn}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 scroll-heading-reveal">
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono tracking-wider uppercase" style={{ color: "var(--iris)" }}>
            {isFa ? "پایگاه دانش مهندسی" : "ENGINEERING_LOG"}
          </p>
          <h2 className="text-xl sm:text-2xl font-black text-[var(--text-primary)]">
            {isFa ? headingFa : headingEn}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {isFa ? subheadingFa : subheadingEn}
          </p>
        </div>

        <Link
          href="/blog"
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-bold shrink-0 transition-opacity hover:opacity-80"
          style={{ color: "var(--pop)" }}
        >
          <span>{isFa ? "مشاهده آرشیو کامل وبلاگ" : "View All Articles"}</span>
          {isFa ? <FiArrowLeft className="w-3.5 h-3.5" /> : <FiArrowRight className="w-3.5 h-3.5" />}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            prefetch={false}
            dir="rtl"
            className="architectural-card p-5 flex flex-col justify-between gap-3 group hover:border-[var(--pop-border)] transition-colors text-right scroll-strip-reveal"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                <span className="font-semibold" style={{ color: "var(--iris)" }}>{post.category}</span>
                <span className="inline-flex items-center gap-1 font-mono shrink-0">
                  <FiClock className="w-3 h-3" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--pop)] transition-colors">
                {post.title}
              </h3>

              {!compact && (
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--pop)] transition-colors pt-1">
              <span>{isFa ? "مطالعه مقاله" : "Read Article (FA)"}</span>
              <FiArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
