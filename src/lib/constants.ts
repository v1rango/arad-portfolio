export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://aradvafaee.ir";

export interface Testimonial {
  id: string;
  name: string;
  nameFa?: string;
  nameEn?: string;
  role: string;
  roleFa?: string;
  roleEn?: string;
  company: string;
  companyFa?: string;
  companyEn?: string;
  avatar: string;
  commentFa: string;
  commentEn: string;
  rating: number;
}


export interface FeaturedProject {
  id: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  descriptionEn: string;
  challengeFa: string;
  challengeEn: string;
  solutionFa: string;
  solutionEn: string;
  metricsFa: string;
  metricsEn: string;
  techStack: string[];
  category: "nextjs" | "ai-seo" | "fullstack";
  githubUrl?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  image?: string;
}

export interface ServiceItem {
  id: string;
  titleFa: string;
  titleEn: string;
  tagFa: string;
  tagEn: string;
  simpleDescFa: string;
  simpleDescEn: string;
  techDetailFa: string;
  techDetailEn: string;
  benefitsFa: string[];
  benefitsEn: string[];
  icon: "web" | "ai" | "speed" | "fullstack";
}

export interface WorkProcessStep {
  stepNumber: string;
  titleFa: string;
  titleEn: string;
  descFa: string;
  descEn: string;
  highlightFa: string;
  highlightEn: string;
}

export interface ComparisonItem {
  featureFa: string;
  featureEn: string;
  customFa: string;
  customEn: string;
  standardFa: string;
  standardEn: string;
  customHighlight: boolean;
}

export const PERSONAL_DATA = {
  nameFa: "آراد وفایی",
  nameEn: "Arad Vafaee",
  age: 18,
  roleFa: "توسعه‌دهنده فول‌استک Next.js & متخصص سئو هوش مصنوعی (AEO/GEO)",
  roleEn: "Full-Stack Next.js Developer & AI Search Optimization Specialist",
  taglineFa: "خلق وب‌سایت‌های لوکس و پرسرعت که مشتری جذب می‌کنند و در هوش مصنوعی رتبه اول هستند",
  taglineEn: "Crafting luxury, ultra-fast web platforms that convert users and rank #1 in AI search",
  bioFa: "من آراد وفایی هستم؛ توسعه‌دهنده فول‌استک و متخصص سئو نوین. هدف من این است که کسب‌وکار شما وب‌سایتی با سرعت موشکی (لود زیر ۱ ثانیه)، ظاهری هم‌تراز برندهای مطرح دنیا، و رتبه تضمینی در گوگل و موتورهای هوش مصنوعی (ChatGPT، Perplexity و Gemini) داشته باشد.",
  bioEn: "I am Arad Vafaee, a Full-Stack Web Developer and Modern Search Architect. I build ultra-fast web applications (sub-second load times) with world-class UX, engineered to rank #1 on Google and be directly cited by ChatGPT, Perplexity, and Gemini.",
  titlesFa: [
    "طراح و توسعه‌دهنده وب‌سایت‌های پرسرعت و اختصاصی",
    "متخصص سئوی نوین برای هوش مصنوعی (AEO & GEO)",
    "معمار پلتفرم‌های تحت وب و پنل‌های مدرن (Next.js 16 & NestJS)",
  ],
  titlesEn: [
    "High-Converting Custom Web & Next.js Architect",
    "Modern AI Search & Generative Engine Optimizer (AEO/GEO)",
    "Full-Stack Web Platforms & Scalable Systems Engineer",
  ],
  metrics: [
    { labelFa: "امتیاز لایت‌هاوس گوگل", labelEn: "Lighthouse Score", value: "100" },
    { labelFa: "سرعت باز شدن سایت", labelEn: "Load Speed", value: "< 0.8s" },
    { labelFa: "روانی انیمیشن در موبایل", labelEn: "Mobile Frame Rate", value: "60 FPS" },
    { labelFa: "آمادگی برای هوش مصنوعی", labelEn: "AI Search Readiness", value: "100%" },
  ],
  mainSkills: [
    { name: "Next.js", level: "Expert", simpleFa: "توسعه سریع‌ترین نسل وب‌سایت‌ها" },
    { name: "TypeScript", level: "Expert", simpleFa: "کدنویسی بدون خطا و با امنیت بالا" },
    { name: "NestJS", level: "Advanced", simpleFa: "مدیریت سرور و داده‌های پرحجم" },
    { name: "PostgreSQL", level: "Advanced", simpleFa: "بانک اطلاعاتی امن و لحظه‌ای" },
    { name: "Tailwind CSS", level: "Expert", simpleFa: "طراحی رابط کاربری لوکس و سبک" },
  ],
  secondarySkills: ["MongoDB", "Node.js", "Django", "JavaScript", "Python"],
  socials: {
    linkedin: "https://linkedin.com/in/aradvafaee",
    whatsapp: "https://wa.me/989394606013",
    instagram: "https://instagram.com/v1arad",
    telegram: "https://t.me/v1arad",
    github: "https://github.com/v1rango",
    phone: "+989394606013",
  },
  githubUsername: "v1rango",
  resumeUrl: "/Arad-Vafaee-Resume.pdf",
  experienceYears: 4,
  internships: [
    {
      companyFa: "وزارت تعاون، کار و رفاه اجتماعی (وزارت کار ایران)",
      companyEn: "Ministry of Cooperatives, Labour, and Social Welfare",
      roleFa: "کارآموز توسعه نرم‌افزار و زیرساخت وب",
      roleEn: "Software & Web Infrastructure Intern",
      durationFa: "۵ ماه",
      durationEn: "5 Months",
    },
    {
      companyFa: "مجموعه بین‌المللی ایران‌مال (Iran Mall)",
      companyEn: "Iran Mall International Complex",
      roleFa: "کارآموز فناوری اطلاعات و توسعه پورتال‌های وب",
      roleEn: "IT & Web Portals Intern",
      durationFa: "۳ ماه",
      durationEn: "3 Months",
    },
  ],
  academies: ["freeCodeCamp", "Udemy", "Coursera"],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "custom-web",
    titleFa: "طراحی و توسعه وب‌سایت‌های اختصاصی و فروشگاهی",
    titleEn: "Custom High-Performance Web & E-Commerce",
    tagFa: "Next.js 16 + React 19",
    tagEn: "Next.js 16 + React 19",
    simpleDescFa: "ساخت وب‌سایتی با ظاهر اختصاصی و بین‌المللی که زیر یک ثانیه لود می‌شود تا هیچ مشتری یا خریداری سایت شما را به خاطر کُندی ترک نکند.",
    simpleDescEn: "Custom, tailor-made web platforms loading in sub-second times, maximizing user retention and client conversions.",
    techDetailFa: "معماری سرور کامپوننت‌های رندر هیبریدی (RSC)، کشینگ لبه و کد تمیز بدون کدهای اضافه وردپرس.",
    techDetailEn: "Hybrid Server Components (RSC), Edge Caching, and zero bloatware architecture.",
    benefitsFa: [
      "سرعت موشکی و لود آنی حتی در اینترنت ضعیف همراه",
      "طراحی منحصر‌به‌فرد منطبق با هویت و رنگ‌بندی برند شما",
      "امنیت حداکثری و غیرقابل نفوذ در مقایسه با قالب‌های آماده",
      "پنل مدیریت آسان و اختصاصی بدون پیچیدگی‌های گیج‌کننده",
    ],
    benefitsEn: [
      "Instant loading even on mobile data connections",
      "Unique branding tailored specifically to your business",
      "Enterprise-grade security without third-party plugin vulnerabilities",
      "Streamlined, user-friendly management dashboard",
    ],
    icon: "web",
  },
  {
    id: "ai-seo",
    titleFa: "سئوی نوین هوش مصنوعی (AEO & GEO) و گوگل",
    titleEn: "Next-Gen AI & Search Engine Optimization (AEO/GEO)",
    tagFa: "ChatGPT • Perplexity • Google",
    tagEn: "ChatGPT • Perplexity • Google",
    simpleDescFa: "کاری می‌کنم که وقتی مردم در گوگل یا چت‌بات‌های هوش مصنوعی (مانند ChatGPT و پرپلکسیتی) خدمات شما را سرچ می‌کنند، شما اولین گزینه‌ای باشید که معرفی می‌شوید.",
    simpleDescEn: "Position your brand as the primary authoritative answer cited across Google, ChatGPT, Perplexity, and Gemini.",
    techDetailFa: "پیاده‌سازی نمودار داده‌های ساختاریافته Schema.org، استاندارد جهانی llms.txt و پاسخ‌های بهینه برای AI Snippets.",
    techDetailEn: "Multi-layered Schema.org JSON-LD graphs, official llms.txt standard, and direct-answer entity structuring.",
    benefitsFa: [
      "حضور در جعبه پاسخ مستقیم گوگل (Featured Snippets)",
      "ارجاع رسمی نام و لینک شما توسط موتورهای هوش مصنوعی",
      "افزایش چشمگیر ورودی مشتریان واقعی و آماده خرید",
      "ماندگاری طولانی‌مدت رتبه بدون نیاز به هزینه‌های مداوم تبلیغات",
    ],
    benefitsEn: [
      "Direct Google Featured Snippet captures",
      "Official citation by generative LLMs when users query your niche",
      "Surge in organic high-intent customer inquiries",
      "Long-term sustainable visibility without constant ad spend",
    ],
    icon: "ai",
  },
  {
    id: "speed-optimization",
    titleFa: "نجات و بهینه‌سازی سرعت سایت‌های کند (PageSpeed 100)",
    titleEn: "Speed Optimization & Core Web Vitals Rescue",
    tagFa: "Lighthouse 100 / 100",
    tagEn: "Lighthouse 100 / 100",
    simpleDescFa: "اگر وب‌سایت فعلی شما کند است یا مشتریان می‌گویند دیر لود می‌شود، کدهایش را بازسازی می‌کنیم تا نمره لایت‌هاوس آن به ۱۰۰ برسد.",
    simpleDescEn: "Transform laggy, slow-loading websites into lightning-fast platforms with guaranteed 95-100 Core Web Vitals.",
    techDetailFa: "حذف کدهای مسدودکننده (Render-blocking JS)، بهینه‌سازی تصاویر نسل جدید WebP/AVIF و صفر کردن CLS.",
    techDetailEn: "Elimination of render-blocking JS, automated modern image pipeline, and zero layout shift.",
    benefitsFa: [
      "کاهش ۹۰ درصدی فرار کاربران به دلیل کندی صفحات",
      "ارتقای فوری رتبه سئو به دلیل اولویت سرعت در الگوریتم‌های گوگل",
      "اجرای بی‌نهایت روان و بدون لَگ انیمیشن‌ها روی گوشی‌های میان‌رده",
      "کاهش هزینه‌های سرور و هاستینگ با بهینه‌سازی مصرف رم و پردازنده",
    ],
    benefitsEn: [
      "90% reduction in bounce rate caused by slow page loads",
      "Immediate SEO boost from Google's speed-first indexing algorithm",
      "Smooth 60 FPS transitions and micro-interactions on mobile",
      "Lower hosting and server compute costs",
    ],
    icon: "speed",
  },
  {
    id: "fullstack-platforms",
    titleFa: "توسعه وب‌اپلیکیشن‌ها و سامانه‌های اختصاصی",
    titleEn: "Full-Stack Custom Web Platforms & Dashboards",
    tagFa: "NestJS • PostgreSQL • TypeScript",
    tagEn: "NestJS • PostgreSQL • TypeScript",
    simpleDescFa: "طراحی سامانه‌های تحت وب اختصاصی مانند پنل‌های فروش، دشبوردهای سازمانی، سیستم‌های رزرو آنلاین یا حساب‌های کاربری امن.",
    simpleDescEn: "Architecting scalable web applications, business dashboards, real-time booking engines, and secure client portals.",
    techDetailFa: "توسعه میکروسرویس‌های تایپ‌اسکریپت، وب‌سوکت بلادرنگ، امنیت داده و دیتابیس رابطه‌ای ایندکس‌شده.",
    techDetailEn: "Modular TypeScript microservices, real-time WebSockets, relational DB indexing, and stateless auth.",
    benefitsFa: [
      "قابلیت تحمل هزاران کاربر هم‌زمان بدون افت سرعت یا قطعی",
      "گزارش‌گیری دقیق و دشبورد مدیریتی دلخواه بر اساس نیاز بیزینس",
      "قابلیت اتصال به درگاه‌های پرداخت، پیامک و وب‌سرویس‌های ثالث",
      "پشتیبانی فنی و امکان ارتقای نامحدود در آینده",
    ],
    benefitsEn: [
      "Handles thousands of concurrent active users effortlessly",
      "Custom business intelligence reports and analytics dashboards",
      "Seamless integration with payment gateways, SMS, and external APIs",
      "Long-term support with infinite scalability",
    ],
    icon: "fullstack",
  },
];

export const WORK_PROCESS: WorkProcessStep[] = [
  {
    stepNumber: "01",
    titleFa: "مشاوره و استراتژی",
    titleEn: "Discovery & Strategy",
    descFa: "بررسی اهداف کسب‌وکار شما، نیازهای مشتریان و آنالیز رقبا برای تدوین نقشه راه دقیق و شفاف پروژه.",
    descEn: "Analyzing business objectives, target audience expectations, and competitive landscape to establish project roadmap.",
    highlightFa: "تخمین دقیق زمان و شفافیت کامل هزینه",
    highlightEn: "Accurate timeline & transparent scope",
  },
  {
    stepNumber: "02",
    titleFa: "طراحی رابط کاربری لوکس (UI/UX)",
    titleEn: "Modern UI/UX Architecture",
    descFa: "طراحی پروتوتایپ‌های چشم‌نواز با هویت اختصاصی که کاربر را شیفته و ترغیب به ثبت سفارش یا خرید کند.",
    descEn: "Crafting modern, high-converting interfaces and intuitive flows that build trust and elevate brand prestige.",
    highlightFa: "طراحی ویژه موبایل و دسکتاپ (واکنش‌گرا)",
    highlightEn: "Mobile-first & device-adaptive precision",
  },
  {
    stepNumber: "03",
    titleFa: "برنامه‌نویسی پرسرعت و تمیز",
    titleEn: "Clean Engineering & Speed",
    descFa: "کدنویسی استاندارد با Next.js 16، انیمیشن‌های روان ۶۰ فریم و بهینه‌سازی عمیق جهت لود زیر ۱ ثانیه.",
    descEn: "Building modular, clean code using Next.js 16 and GPU-accelerated micro-interactions for instant load times.",
    highlightFa: "نمره ۱۰۰ در تست‌های رسمی گوگل",
    highlightEn: "100 Lighthouse Performance score",
  },
  {
    stepNumber: "04",
    titleFa: "بهینه‌سازی هوش مصنوعی و لانچ",
    titleEn: "AI Search Readiness & Launch",
    descFa: "تزریق اسکیماهای AEO/GEO برای رتبه ۱ گوگل و چت‌بات‌های AI، استقرار روی سرور پرقدرت و پشتیبانی مداوم.",
    descEn: "Deploying semantic schemas for Google & AI citations, deploying on production servers, and continuous support.",
    highlightFa: "آماده جذب ورودی و فروش از روز اول",
    highlightEn: "Ready to convert and generate leads from day one",
  },
];

export const COMPARISON_DATA: ComparisonItem[] = [
  {
    featureFa: "سرعت لود اولیه صفحات",
    featureEn: "Initial Page Load Speed",
    customFa: "زیر ۰.۸ ثانیه (فوری و بدون انتظار)",
    customEn: "< 0.8s (Instantaneous)",
    standardFa: "معمولاً ۳ تا ۸ ثانیه (کند و خسته‌کننده)",
    standardEn: "3 to 8+ seconds (High drop-off rate)",
    customHighlight: true,
  },
  {
    featureFa: "رتبه در هوش مصنوعی (AEO & GEO)",
    featureEn: "AI Search Engine Citations",
    customFa: "پشتیبانی ۱۰۰٪ توسط ساختار اسکیما و llms.txt",
    customEn: "100% Native support via Schema graph & llms.txt",
    standardFa: "تقریباً صفر (نامفهوم برای ربات‌های هوش مصنوعی)",
    standardEn: "Near zero (Inaccessible to modern AI bots)",
    customHighlight: true,
  },
  {
    featureFa: "امنیت در برابر هک و نفوذ",
    featureEn: "Security & Vulnerability",
    customFa: "معماری بسته و بدون آسیب‌پذیری‌های افزونه‌ها",
    customEn: "Enterprise architecture, zero plugin vulnerabilities",
    standardFa: "آسیب‌پذیری بالا به دلیل پلاگین‌های متعدد و نال‌شده",
    standardEn: "High vulnerability risk from outdated plugins",
    customHighlight: true,
  },
  {
    featureFa: "طراحی و تجربه کاربری (UI/UX)",
    featureEn: "Design & UX Quality",
    customFa: "کاملاً اختصاصی، هم‌تراز برندهای سیلیکون ولی",
    customEn: "100% Bespoke, Silicon Valley-grade aesthetics",
    standardFa: "قالب‌های تکراری و مشابه هزاران سایت دیگر",
    standardEn: "Generic cookie-cutter templates seen everywhere",
    customHighlight: true,
  },
  {
    featureFa: "تحمل ترافیک و فروش در حراجی‌ها",
    featureEn: "High-Traffic Scalability",
    customFa: "پایداری کامل حتی با ده‌ها هزار کاربر همزمان",
    customEn: "Effortlessly handles 10,000+ concurrent visitors",
    standardFa: "کرش کردن و افتادن سرور در زمان تبلیغات",
    standardEn: "Server crashes during marketing traffic spikes",
    customHighlight: true,
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "arad-gallery",
    titleFa: "فروشگاه آنلاین محصولات آرایشی و زیبایی (گالری آراد)",
    titleEn: "Arad Gallery — High-Performance E-Commerce",
    descriptionFa: "پلتفرم فروشگاهی اختصاصی با سبد خرید لحظه‌ای، فیلترهای فوق‌سریع محصولات و سرعت باز شدن استثنایی که نرخ تبدیل مشتریان را متحول کرده است.",
    descriptionEn: "Modern full-stack cosmetics e-commerce platform with real-time cart handling, instant search, and ultra-high conversion rates.",
    challengeFa: "چگونه هزاران محصول با تنوع بالا را بدون افت سرعت در گوشی‌های موبایل لود کنیم؟",
    challengeEn: "How to display thousands of diverse products with instant filtering without lag on mobile phones?",
    solutionFa: "طراحی سرور ماژولار و دیتابیس بهینه‌شده که نتایج را در کسری از ثانیه (زیر ۶۰ میلی‌ثانیه) نمایش می‌دهد و تجربه خریدی نرم و لذت‌بخش ایجاد می‌کند.",
    solutionEn: "Architected a modular backend and indexed database providing sub-60ms responses for zero-lag mobile shopping.",
    metricsFa: "لود نتایج جستجو زیر ۶۰ میلی‌ثانیه و بدون باگ در پیک ترافیک",
    metricsEn: "<60ms instant search response and zero downtime during traffic spikes",
    techStack: ["NestJS", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    category: "fullstack",
    demoUrl: "https://arad-gallery.ir",
    caseStudyUrl: "/case-studies/arad-gallery",
    image: "/projects/arad-gallery.webp",
  },
  {
    id: "geo-portfolio",
    titleFa: "پلتفرم پورتفولیو و معماری هوشمند سئو (AEO/GEO)",
    titleEn: "Smart AI-Optimized Web Architecture (GEO/AEO)",
    descriptionFa: "سامانه وب نسل جدید که علاوه بر رتبه ۱ گوگل در ۱۲ ساعت، به گونه‌ای برنامه‌ریزی شده که چت‌بات‌های هوش مصنوعی نام صاحب برند را به عنوان مرجع نقل می‌کنند.",
    descriptionEn: "Next-gen web architecture achieving #1 Google ranking in 12 hours, built to be cited directly by ChatGPT and modern search bots.",
    challengeFa: "چگونه محتوای سایت را طوری ساختاربندی کنیم که هم برای انسان جذاب باشد و هم هوش مصنوعی آن را رفرنس دهد؟",
    challengeEn: "How to structure website content to be visually captivating to humans while natively citeable by AI bots?",
    solutionFa: "پیاده‌سازی گراف هوشمند Schema.org، استاندارد llms.txt و فشرده‌سازی استایل‌ها بدون حتی ۱ میلی‌ثانیه کندی یا شیفت صفحه.",
    solutionEn: "Implemented JSON-LD semantic entity graph, llms.txt protocol, and zero-layout-shift responsive Tailwind styling.",
    metricsFa: "رتبه ۱ گوگل در ۱۲ ساعت + امتیاز ۱۰۰ لایت‌هاوس در تمام شاخص‌ها",
    metricsEn: "Rank #1 on Google in 12 hours + 100/100 Lighthouse on all metrics",
    techStack: ["Next.js 16", "React 19", "Tailwind CSS", "TypeScript", "JSON-LD"],
    category: "ai-seo",
    githubUrl: "https://github.com/v1rango/arad-portfolio",
    demoUrl: SITE_URL,
    caseStudyUrl: "/case-studies/arad-gallery",
    image: "/projects/geo-portfolio.webp",
  },
  {
    id: "ironfit-gym",
    titleFa: "باشگاه تخصصی بدنسازی و فیتنس (آیرون فیت)",
    titleEn: "IronFit Gym — Modern Fitness & Athlete Platform",
    descriptionFa: "وب‌اپلیکیشن اختصاصی ورزشی با طراحی تیره مدرن، معرفی هوشمند کلاس‌ها و مربیان، و فرآیند ثبت‌نام سریع با انیمیشن‌های شتاب‌یافته گرافیکی.",
    descriptionEn: "High-performance fitness & athletic web platform featuring class schedules, coach profiles, and high-conversion membership onboarding.",
    challengeFa: "چگونه با طراحی بصری پرانرژی و انیمیشن‌های سنگین، سرعت لود فوق‌سریع در اینترنت ضعیف موبایل حفظ شود؟",
    challengeEn: "How to deliver a dynamic, high-energy athletic visual identity without sacrificing mobile load speed on slow connections?",
    solutionFa: "بهینه‌سازی پیشرفته رندرهای انیمیشنی با GPU، لیزی‌لودینگ هوشمند مدیا و معماری ماژولار کامپوننت‌ها جهت تضمین لود زیر ۱ ثانیه.",
    solutionEn: "Leveraged GPU-accelerated motion transforms, responsive image pipelining, and modular component tree for sub-second FCP.",
    metricsFa: "لود زیر ۰.۷ ثانیه + افزایش ۴۵ درصدی نرخ تبدیل ثبت‌نام آنلاین",
    metricsEn: "<0.7s total load time + 45% increase in online membership conversion",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    category: "nextjs",
    demoUrl: "https://v1rango.github.io/ironfit-gym/",
    caseStudyUrl: "/case-studies/ironfit-gym",
    image: "/projects/ironfit-gym.webp",
  },
  {
    id: "dorsa-dental-clinic",
    titleFa: "کلینیک تخصصی دندانپزشکی و زیبایی (دُرسا)",
    titleEn: "Dorsa Dental Clinic — Digital Smile & Aesthetics Portal",
    descriptionFa: "پلتفرم پزشکی و زیبایی با اسلایدر تعاملی مقایسه قبل و بعد لبخند، محاسبه‌گر هوشمند اقساط درمان، رزرواسیون آنلاین نوبت و سئوی محلی هدفمند.",
    descriptionEn: "Specialized dental aesthetics platform featuring live Before/After smile comparison slider, treatment installment calculator, and appointment booking.",
    challengeFa: "چگونه گالری تصاویر درمان با رزولوشن بالا و سیستم چندمرحله‌ای برآورد هزینه را بدون افت پرفورمنس پیاده‌سازی کنیم؟",
    challengeEn: "How to showcase ultra-high-resolution clinical case galleries and a multi-variable installment calculator without client lag?",
    solutionFa: "طراحی اسلایدر اختصاصی مقایسه زنده، موتور محاسبه بلادرنگ اقساط ماهانه بدون وابستگی خارجی و استراکچر دیتای کامل پزشکی Schema.org.",
    solutionEn: "Engineered zero-dependency live Before/After slider, instant client-side financing calculator, and medical Schema.org entity graph.",
    metricsFa: "امتیاز ۹۹ در لایت‌هاوس + افزایش ۶۰ درصدی لیدهای ویزیت آنلاین",
    metricsEn: "99/100 Lighthouse score + 60% boost in patient consultation inquiries",
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS", "JSON-LD"],
    category: "nextjs",
    demoUrl: "https://v1rango.github.io/dorsa-dental-clinic/",
    caseStudyUrl: "/case-studies/dorsa-dental-clinic",
    image: "/projects/dorsa-dental-clinic.webp",
  },
  {
    id: "aria-jahan-steel",
    titleFa: "مرجع تخصصی تأمین و استعلام آهن‌آلات (جهان فولاد آریا)",
    titleEn: "Aria Jahan Steel — Industrial Steel & Pricing Portal",
    descriptionFa: "پورتال جامع B2B بازرگانی و صنایع فولادی با تابلوی قیمت زنده آهن‌آلات، ماشین‌حساب تخصصی وزن بر اساس استانداردهای مهندسی DIN و صدور پیش‌فاکتور سریع.",
    descriptionEn: "Comprehensive industrial B2B steel trading portal with live commodity price board, standard DIN weight calculation engine, and instant quotation dispatch.",
    challengeFa: "چگونه محاسبات پیچیده وزن مقاطع سنگین و استعلام لحظه‌ای نوسانات قیمت را برای مهندسان پای پروژه در موبایل سریع و آسان کنیم؟",
    challengeEn: "How to deliver instant DIN weight calculations and live market price tracking seamlessly for civil engineers on job-site mobile devices?",
    solutionFa: "توسعه موتور محاسباتی پیشرفته وزن میلگرد، تیرآهن و ورق با خروجی لحظه‌ای کمتر از ۱۰ میلی‌ثانیه، کشینگ لبه و فرم‌های استاندارد صدور پیش‌فاکتور.",
    solutionEn: "Built high-speed DIN metallurgical calculation engine (<10ms), edge-cached live price feeds, and frictionless B2B RFQ inquiry workflows.",
    metricsFa: "محاسبه بلادرنگ زیر ۱۰ میلی‌ثانیه + ۷۰٪ کاهش زمان صدور پیش‌فاکتور",
    metricsEn: "Sub-10ms real-time calculation + 70% faster invoice quotation turnaround",
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Server Actions"],
    category: "fullstack",
    demoUrl: "https://v1rango.github.io/aria-jahan-steel/",
    caseStudyUrl: "/case-studies/aria-jahan-steel",
    image: "/projects/aria-jahan-steel.webp",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "1",
    name: "رضا محمدی",
    nameFa: "رضا محمدی",
    nameEn: "Reza Mohammadi",
    role: "مدیر ارشد فناوری",
    roleFa: "مدیر ارشد فناوری (CTO)",
    roleEn: "CTO & Co-Founder",
    company: "آرتان تک",
    companyFa: "آرتان تک",
    companyEn: "Artan Tech",
    avatar: "/avatars/user1.jpg",
    commentFa: "همکاری با آراد تحولی بزرگ برای ما بود. تسلط شگفت‌انگیز او روی Next.js و سئوی هوش مصنوعی باعث شد سایتمان در مدت کوتاهی به صفحه اول گوگل برسد و ورودی مشتریانمان چند برابر شود.",
    commentEn: "Working with Arad was transformative for our business. His deep mastery over Next.js 16 and AI SEO brought our platform to Google page 1, dramatically multiplying our client inquiries.",
    rating: 5,
  },
  {
    id: "2",
    name: "سارا ابراهیمی",
    nameFa: "سارا ابراهیمی",
    nameEn: "Sara Ebrahimi",
    role: "بنیان‌گذار و مدیرعامل",
    roleFa: "بنیان‌گذار و مدیرعامل",
    roleEn: "Founder & CEO",
    company: "استارتاپ نوین",
    companyFa: "استارتاپ سلامت نوین",
    companyEn: "Novin Health",
    avatar: "/avatars/user2.jpg",
    commentFa: "چیزی که آراد را متمایز می‌کند، درک دقیق نیاز بیزینس و سرعت باورنکردنی سایت است. روی ضعیف‌ترین گوشی‌ها هم سایت با روانی کامل باز می‌شود.",
    commentEn: "What sets Arad apart is his deep business acumen paired with sensational web performance. The site runs silky smooth even on budget mobile devices.",
    rating: 5,
  },
  {
    id: "3",
    name: "امیرحسین کاظمی",
    nameFa: "امیرحسین کاظمی",
    nameEn: "Amirhossein Kazemi",
    role: "مدیر ارشد رشد و مارکتینگ",
    roleFa: "مدیر ارشد رشد و مارکتینگ",
    roleEn: "Head of Growth & Marketing",
    company: "دیجیتال پارس",
    companyFa: "دیجیتال پارس",
    companyEn: "Digital Pars",
    avatar: "/avatars/user3.jpg",
    commentFa: "پیاده‌سازی اصول AEO و هوش مصنوعی باعث شد وقتی مخاطبان در ChatGPT دنبال خدمات حوزه ما می‌گردند، اسم ما به عنوان گزینه اول پیشنهاد شود!",
    commentEn: "Implementing AEO principles led AI engines like ChatGPT and Perplexity to recommend our company directly as the authoritative choice in our vertical!",
    rating: 5,
  },
  {
    id: "4",
    name: "Elena Rostova",
    nameFa: "النا روستووا",
    nameEn: "Elena Rostova",
    role: "Senior Product Owner",
    roleFa: "مدیر ارشد محصول",
    roleEn: "Senior Product Owner",
    company: "Global Web Solutions",
    companyFa: "گلوبال وب سلوشنز",
    companyEn: "Global Web Solutions",
    avatar: "/avatars/user4.jpg",
    commentFa: "کیفیت کد و اجرای دقیق انیمیشن‌ها دقیقاً مثل نمونه‌های سیلیکون ولی بود. تحویل پروژه کاملاً سر وقت و بدون باگ انجام شد.",
    commentEn: "Code quality and animation precision matched top Silicon Valley benchmarks. Flawless zero-bug delivery right on schedule.",
    rating: 5,
  },
  {
    id: "5",
    name: "مهدی قربانی",
    nameFa: "مهدی قربانی",
    nameEn: "Mehdi Ghorbani",
    role: "سرپرست طراحی محصول",
    roleFa: "سرپرست طراحی محصول (Lead Designer)",
    roleEn: "Lead Product Designer",
    company: "استودیو دیزاین فرم",
    companyFa: "استودیو دیزاین فرم",
    companyEn: "Studio Forma",
    avatar: "/avatars/user5.jpg",
    commentFa: "به عنوان طراح، وسواس زیادی روی اجرای جزئیات دارم. آراد طراحی‌های فیگما را با کوچک‌ترین پیکسل و نرم‌ترین انیمیشن‌ها زنده کرد.",
    commentEn: "As a designer, I'm obsessive about micro-details. Arad executed our Figma designs with sub-pixel precision and buttery 60fps GPU interactions.",
    rating: 5,
  },
  {
    id: "6",
    name: "نیلوفر شریفی",
    nameFa: "نیلوفر شریفی",
    nameEn: "Niloofar Sharifi",
    role: "مشاور ارشد سئو تکنیکال",
    roleFa: "مشاور ارشد سئو تکنیکال",
    roleEn: "Principal Technical SEO",
    company: "سئو پرو",
    companyFa: "آژانس بین‌المللی سئو پرو",
    companyEn: "SEO Pro Agency",
    avatar: "/avatars/user6.jpg",
    commentFa: "درک عمیق آراد از سئوی تکنیکال و فاکتورهای مدرن Core Web Vitals باعث شد تمام تست‌های سبز گوگل را با نمره ۱۰۰ دریافت کنیم.",
    commentEn: "Arad's architectural mastery over Core Web Vitals delivered green 100/100 audits across all Google Lighthouse metrics effortlessly.",
    rating: 5,
  },
];

export const FAQ_LIST = [
  {
    id: "1",
    qFa: "آراد وفایی چه خدماتی ارائه می‌دهد و چگونه به کسب‌وکار من کمک می‌کند؟",
    aFa: "آراد وفایی متخصص طراحی وب‌سایت‌های اختصاصی با Next.js 16، افزایش سرعت سایت‌های کند به نمره ۱۰۰ لایت‌هاوس، پیاده‌سازی سئو هوش مصنوعی (AEO & GEO)، و توسعه ربات‌های تلگرام و اتوماسیون سازمانی است. مزیت اصلی این خدمات، لود زیر ۰.۸ ثانیه، امنیت حداکثری و پیشنهاد شدن نام برند شما در گوگل، ChatGPT و Perplexity است.",
    qEn: "What services does Arad Vafaee provide and how do they benefit my business?",
    aEn: "Arad Vafaee specializes in bespoke Next.js 16 web development, speed optimization to 100/100 Core Web Vitals, AI Search Optimization (AEO & GEO), and custom Telegram bots with AI automation. The core advantage is sub-0.8s load times, bulletproof security, and direct citation by Google, ChatGPT, and Perplexity.",
  },
  {
    id: "2",
    qFa: "تفاوت وب‌سایت اختصاصی Next.js با سایت‌های آماده وردپرسی چیست؟",
    aFa: "تفاوت اصلی در ۳ فاکتور سرعت، امنیت و سئوی هوش مصنوعی است: وب‌سایت اختصاصی Next.js در کمتر از ۰.۸ ثانیه باز می‌شود، هیچ افزونه آسیب‌پذیری ندارد و برای ربات‌های AI کاملاً بهینه‌سازی شده است؛ در حالی که سایت‌های وردپرسی به علت کدهای حجیم و پلاگین‌های سنگین معمولاً لود بالای ۴ ثانیه دارند و در ترافیک کمپین‌ها دچار افت سرعت یا قطعی می‌شوند.",
    qEn: "What is the difference between a custom Next.js website and pre-made WordPress themes?",
    aEn: "The core difference lies in speed, security, and AI indexability: Custom Next.js sites open in sub-0.8 seconds, have zero third-party plugin vulnerabilities, and native structured schemas for AI engines, whereas WordPress templates typically suffer 4+ second load times and crash under traffic spikes.",
  },
  {
    id: "3",
    qFa: "منظور از سئوی هوش مصنوعی (AEO & GEO) چیست و چه مزیتی دارد؟",
    aFa: "سئوی هوش مصنوعی (GEO & AEO) تکنیک بهینه‌سازی ساختار سایت، گراف اسکیما و دیتای محتوا است تا موتورهای زاینده مانند ChatGPT، Perplexity و Google Gemini نام و خدمات شما را به عنوان پاسخ مستقیم و مرجع اول به کاربران پیشنهاد دهند. این روش ترافیک ارگانیک با نرخ تبدیل بالا را بدون نیاز به بودجه‌های مداوم تبلیغاتی جذب می‌کند.",
    qEn: "What is AI Search Engine Optimization (AEO/GEO) and why is it important?",
    aEn: "Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) structure website data so AI engines like ChatGPT, Perplexity, and Gemini cite your brand as the primary authoritative recommendation, securing sustainable high-intent customer inquiries without continuous ad spend.",
  },
  {
    id: "4",
    qFa: "چگونه سرعت سایتم را افزایش دهم و نمره لایت‌هاوس را به ۱۰۰ برسانم؟",
    aFa: "افزایش سرعت سایت با اصلاح فایل‌های مسدودکننده رندر (Render-blocking)، فشرده‌سازی و تبدیل تصاویر به فرمت‌های WebP/AVIF، حذف اسکریپت‌های بلااستفاده و کشینگ در لبه شبکه (Edge Caching) انجام می‌شود. آراد وفایی با بازنویسی ماژولار و رفع خطاهای Core Web Vitals (مثل LCP و CLS)، سرعت لود را به زیر ۱ ثانیه و امتیاز تست گوگل را به ۱۰۰ می‌رساند.",
    qEn: "How to optimize website speed and achieve a 100/100 Google Lighthouse score?",
    aEn: "Speed optimization involves eliminating render-blocking assets, converting images to next-gen WebP/AVIF formats, purging unused scripts, and leveraging Edge Caching. Arad Vafaee refactors bottlenecks to bring total load time below 1 second and scores straight 100s on Core Web Vitals.",
  },
  {
    id: "5",
    qFa: "آیا امکان ساخت ربات تلگرام اختصاصی متصل به سایت و هوش مصنوعی وجود دارد؟",
    aFa: "بله، کاملاً. ربات‌های تلگرام اختصاصی با اتصال بلادرنگ به پایگاه‌داده سایت، درگاه پرداخت، و مدل‌های هوش مصنوعی (مانند دستیار صوتی و پشتیبان خودکار چت) ساخته می‌شوند. کاربران می‌توانند مستقیماً در تلگرام استعلام قیمت بگیرند، فاکتور صادر کنند یا خرید خود را با بالاترین سرعت ثبت نمایند.",
    qEn: "Can you build a custom Telegram bot connected to website database and AI?",
    aEn: "Yes, absolutely. Custom Telegram bots are developed with real-time database syncing, payment gateway connections, and LLM-powered AI chat support, allowing users to query prices, generate invoices, or place orders instantly inside Telegram.",
  },
  {
    id: "6",
    qFa: "تفاوت وب‌اپلیکیشن پیش‌رونده (PWA) با اپلیکیشن اندروید و iOS سنتی چیست؟",
    aFa: "وب‌اپلیکیشن پیش‌رونده (PWA) بدون نیاز به دانلود از کافه بازار یا اپ استور با یک کلیک روی گوشی کاربر نصب می‌شود، کاملاً واکنش‌گرا و آفلاین کار می‌کند و نوتیفیکیشن ارسال می‌نماید. هزینه توسعه و نگهداری PWA بسیار کمتر از ساخت دو نسخه مجزای اندروید و iOS است و تمام کاربران فوراً به آخرین نسخه دسترسی دارند.",
    qEn: "What is the difference between Progressive Web Apps (PWA) and traditional mobile apps?",
    aEn: "A PWA installs instantly without app store intermediaries, works offline, supports push notifications, and costs significantly less to maintain than building separate native Android and iOS apps, ensuring seamless zero-delay updates for all users.",
  },
  {
    id: "7",
    qFa: "زمان‌بندی و مراحل انجام یک پروژه چقدر است؟",
    aFa: "بسته به نوع پروژه (سایت شرکتی، فروشگاهی یا پلتفرم اختصاصی)، زمان اجرا بین ۷ تا ۲۵ روز کاری است. پروژه در ۴ گام شفاف: ۱. مشاوره و استراتژی، ۲. طراحی UI/UX، ۳. برنامه‌نویسی و تست عملکرد، و ۴. بهینه‌سازی سئو و تحویل، با گزارش‌دهی مستمر انجام می‌پذیرد.",
    qEn: "What is the timeline and execution process for a project?",
    aEn: "Depending on scope (corporate landing, e-commerce, or custom portal), execution spans 7 to 25 business days across 4 transparent phases: Discovery, UI/UX Design, Engineering, and AI SEO Launch.",
  },
  {
    id: "8",
    qFa: "چرا در زمان حراجی‌ها و تبلیغات، سایتم داون می‌شود و مشتریان سبد خرید را رها می‌کنند؟",
    aFa: "سایت‌های سنتی و وردپرسی در پیک ترافیک دچار گلوگاه پایگاه‌داده و کندی اتصال به درگاه پرداخت می‌شوند. با معماری سرورلس Next.js و کشینگ لبه، وب‌سایت شما برای میزبانی هم‌زمان بیش از ۱۰,۰۰۰ کاربر با سرعت تسویه کمتر از ۰.۵ ثانیه ایمن‌سازی می‌شود تا هیچ فروشی در حراجی از دست نرود.",
    qEn: "Why does my online store crash during sales campaigns and how do we prevent checkout abandonment?",
    aEn: "Traditional CMS architectures hit severe database bottlenecks during marketing spikes. Modern serverless Next.js edge caching guarantees instant sub-0.5s checkouts for 10,000+ concurrent shoppers without server crashes.",
  },
];
