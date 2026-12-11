/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION (`src/data/portfolioItems.ts`)
 * ============================================================================
 * Add, edit, or remove your Websites, Android Apps, Resume PDF path,
 * Digital Marketing campaigns, and Coming Soon slots right here.
 * The Tablet OS Projects Hub (`#projects`) reads directly from this file.
 * ============================================================================
 */

export interface WebsiteProject {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  /**
   * Optional screenshot URL or `/images/...` path inside `public/`.
   * Leave as `''` to render the built-in interactive browser wireframe preview.
   */
  thumbnail: string;
  accentGradient: string;
  techStack: string[];
  /** Paste your live deployed site URL here */
  liveUrl: string;
  /** Optional GitHub repository URL */
  githubUrl?: string;
  year: string;
  architecture: string[];
  highlights: string[];
  /** Set true for template placeholder slots */
  isPlaceholder?: boolean;
}

export interface AndroidAppItem {
  id: string;
  name: string;
  tagline: string;
  version: string;
  techStack: string[];
  /** Paste APK download link (e.g. GitHub Releases or Google Drive) */
  apkUrl?: string;
  /** Paste GitHub repository URL */
  githubUrl?: string;
  accentColor: string;
  highlights: string[];
  screens: {
    title: string;
    subtitle: string;
    metrics?: { label: string; value: string }[];
    items?: string[];
  }[];
  isPlaceholder?: boolean;
}

export interface MarketingCampaign {
  id: string;
  channel: 'SEO Audit' | 'Meta & Google Ads' | 'Google Business Profile' | 'Instagram Reels';
  title: string;
  client: string;
  summary: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  /** Optional Instagram Reel / Case study link */
  caseUrl?: string;
}

export interface ResumeConfig {
  /** Place your PDF at `public/resume.pdf` or paste an external PDF URL */
  filePath: string;
  fileName: string;
  fullName: string;
  headline: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  summary: string;
  skillGroups: {
    category: string;
    skills: string[];
  }[];
  experienceHighlights: {
    role: string;
    org: string;
    period: string;
    points: string[];
  }[];
}

export interface ComingSoonSlot {
  id: string;
  title: string;
  category: 'Website' | 'Android App' | 'AI Workflow' | 'Document';
  eta: string;
  description: string;
}

/* ==========================================================================
 * 1. WEBSITE PROJECTS (Rendered as Boxy Bento Widgets in Tablet OS)
 * ========================================================================== */
export const websiteProjects: WebsiteProject[] = [
  {
    id: 'adhyatma-yoga',
    title: 'Adhyatma Yoga',
    tagline: 'Wellness & Mindfulness Web Platform',
    summary:
      'Modern yoga studio & guided meditation platform designed for high-converting class bookings.',
    thumbnail: '', // Paste e.g. '/images/adhyatma-yoga.png'
    accentGradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    techStack: ['Next.js', 'React', 'Tailwind', 'Supabase'],
    liveUrl: 'https://www.instagram.com/reel/DY4v3FBoxk0/', // Replace with live website URL
    githubUrl: 'https://github.com/', // Replace with repo URL
    year: '2026',
    architecture: [
      'App Router SSR pages with responsive studio schedule & class discovery',
      'Lead capture & session inquiry pipeline backed by Supabase',
      'Mobile-first video & reel showcase integration for guided flows',
    ],
    highlights: [
      'Clean wellness UI with fast-loading hero & class booking flow',
      'SEO-structured landing pages for local & online yoga programs',
    ],
  },
  {
    id: 'janayebyrajni-store',
    title: 'Janaye by Rajni',
    tagline: 'Indian Heritage Jewellery E-Commerce',
    summary:
      'Conversion-focused Shopify storefront & product launch experience for artisanal jewellery.',
    thumbnail: '', // Paste e.g. '/images/janaye-store.png'
    accentGradient: 'from-amber-400 via-orange-500 to-rose-500',
    techStack: ['Shopify', 'Tailwind', 'SEO', 'Meta Ads'],
    liveUrl: 'https://www.instagram.com/reel/DXb7mjygZD2/', // Replace with live Shopify store URL
    year: '2026',
    architecture: [
      'Custom storefront merchandising with mobile-first product galleries',
      'Integrated reel-to-product funnel driving social traffic to checkout',
      'Optimized metadata, schema markup, and fast asset delivery',
    ],
    highlights: [
      'Built launch campaign reels & storefront product storytelling',
      'Structured collections for high mobile conversion rates',
    ],
  },
  {
    id: 'aryan-ai-portfolio',
    title: 'Aryan.dev OS & Lead Engine',
    tagline: 'Full-Stack Portfolio & CRM Backend',
    summary:
      'Next.js App Router portfolio with Supabase lead storage and password-protected admin portal.',
    thumbnail: '', // Paste screenshot URL if desired
    accentGradient: 'from-indigo-500 via-violet-500 to-sky-500',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Framer Motion'],
    liveUrl: '#home',
    githubUrl: 'https://github.com/',
    year: '2026',
    architecture: [
      'POST /api/contact validates & persists leads into Supabase PostgreSQL',
      'GET /api/admin/leads uses service-role client & Bearer token auth',
      'Interactive Tablet OS Hub driven by typed portfolioItems config',
    ],
    highlights: [
      'Zero-downtime API routes with server-side validation & RLS bypass for admin',
      'Cohesive Emhance-inspired radial mesh & glassmorphic design system',
    ],
  },
  {
    id: 'upcoming-ai-web-slot',
    title: 'AI SaaS Build (Slot)',
    tagline: 'Placeholder — Ready for Your Next Launch',
    summary:
      'Drop in your next Next.js, AI agent dashboard, or client website URL inside portfolioItems.ts.',
    thumbnail: '',
    accentGradient: 'from-sky-400 via-cyan-500 to-emerald-400',
    techStack: ['Next.js', 'Supabase', 'AI Agents'],
    liveUrl: '#contact',
    year: 'Upcoming',
    architecture: [
      'Edit the `websiteProjects` array in `src/data/portfolioItems.ts`',
      'Add a `thumbnail` URL, `liveUrl`, `githubUrl`, and `techStack` tags',
    ],
    highlights: [
      'Automatically appears as an interactive Bento widget with Inspect modal',
    ],
    isPlaceholder: true,
  },
];

/* ==========================================================================
 * 2. ANDROID APPS (Rendered in the Native Mobile Frame Drawer)
 * ========================================================================== */
export const androidApps: AndroidAppItem[] = [
  {
    id: 'inventra',
    name: 'Inventra',
    tagline: 'Smart Inventory & Stock Control',
    version: 'v1.2 · Kotlin & Compose',
    techStack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room / MVVM'],
    apkUrl: '', // Paste APK download URL here
    githubUrl: 'https://github.com/', // Paste GitHub repo URL here
    accentColor: 'from-emerald-500 to-teal-600',
    highlights: [
      'Real-time SKU stock tracking with low-inventory alerts',
      'Clean Architecture + MVVM state management using Kotlin Coroutines & Flow',
      'Material You dynamic cards with barcode/quick-search workflow',
    ],
    screens: [
      {
        title: 'Stock Overview',
        subtitle: 'Live warehouse snapshot & restock triggers',
        metrics: [
          { label: 'Active SKUs', value: '1,248' },
          { label: 'Low Stock', value: '14' },
          { label: 'Synced', value: '100%' },
        ],
        items: [
          'Wireless Barcode Scan · Ready',
          'Supplier Reorder Queue · 4 Pending',
          'Daily Stock Valuation · Updated',
        ],
      },
      {
        title: 'Quick Adjustments',
        subtitle: 'Instant + / - stock movement & audit trail',
        metrics: [
          { label: 'Today In', value: '+86' },
          { label: 'Today Out', value: '-52' },
          { label: 'Alerts', value: '3' },
        ],
        items: [
          'SKU-402 · Espresso Beans (+24 units)',
          'SKU-118 · Ceramic Mug (-12 units)',
          'SKU-905 · Filter Pack (Low threshold)',
        ],
      },
    ],
  },
  {
    id: 'kotlin-ai-slot',
    name: 'Next Kotlin App',
    tagline: 'Upcoming Android + AI Assistant Build',
    version: 'Template Slot',
    techStack: ['Kotlin', 'Compose', 'Gemini API', 'Clean Arch'],
    githubUrl: 'https://github.com/',
    accentColor: 'from-indigo-500 to-sky-500',
    highlights: [
      'Add a new object to `androidApps` in `src/data/portfolioItems.ts`',
      'Supports APK download links, GitHub URLs, and interactive screen tabs',
    ],
    screens: [
      {
        title: 'Slot Ready',
        subtitle: 'Configure in src/data/portfolioItems.ts',
        metrics: [
          { label: 'SDK', value: 'API 35' },
          { label: 'UI', value: 'Compose' },
          { label: 'Status', value: 'Draft' },
        ],
        items: [
          'Paste your `apkUrl` and `githubUrl`',
          'Customize `screens` metrics and feature list',
        ],
      },
    ],
    isPlaceholder: true,
  },
];

/* ==========================================================================
 * 3. RESUME CONFIG (Rendered in the In-Tablet Resume Reader App)
 * ========================================================================== */
export const resumeConfig: ResumeConfig = {
  filePath: '/resume.pdf', // Place your file at `public/resume.pdf`
  fileName: 'Aryan_Jadhav_Resume.pdf',
  fullName: 'Aryan Jadhav',
  headline: 'Android Developer · Full-Stack & AI Builder · Digital Marketer',
  location: 'India · Open to Internships & Freelance',
  email: 'contact@aryan.dev',
  linkedinUrl: 'https://www.linkedin.com/in/aryan-jadhav-a856612b6/',
  githubUrl: 'https://github.com/',
  summary:
    'Software Developer & AI Builder crafting native Kotlin & Jetpack Compose Android applications, full-stack Next.js + Supabase web platforms, production AI agent workflows, and performance-driven digital marketing systems.',
  skillGroups: [
    {
      category: 'Android & Mobile',
      skills: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM / Clean Architecture', 'Coroutines & Flow', 'Room DB'],
    },
    {
      category: 'Web & AI Systems',
      skills: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'AI Agents & LLMs'],
    },
    {
      category: 'Growth & Marketing',
      skills: ['Technical SEO Audits', 'Meta & Google Ads', 'Google Business Profile', 'Reels & Short-Form Content'],
    },
  ],
  experienceHighlights: [
    {
      role: 'Android & Full-Stack Builder',
      org: 'Independent Projects & Freelance',
      period: '2024 — Present',
      points: [
        'Architected Inventra inventory management app in Kotlin & Jetpack Compose using Clean Architecture.',
        'Built and deployed client storefronts, Next.js web platforms, and Supabase lead pipelines.',
      ],
    },
    {
      role: 'Digital Marketer & Content Strategist',
      org: 'Creators & D2C Brands',
      period: '2024 — Present',
      points: [
        'Scaled D2C fashion & fitness brands through short-form reels, SEO audits, and paid Meta/Google Ads.',
      ],
    },
  ],
};

/* ==========================================================================
 * 4. DIGITAL MARKETING & GROWTH CAMPAIGNS (Growth & Ads App)
 * ========================================================================== */
export const marketingCampaigns: MarketingCampaign[] = [
  {
    id: 'fitness-reels-growth',
    channel: 'Instagram Reels',
    title: 'Fitness Brand — 0 to 500K Organic Views',
    client: 'Fitness Studio',
    summary:
      'Engineered a high-retention short-form reel cadence with hook scripting, fast-cut pacing, and trend audio.',
    metrics: [
      { label: 'Total Views', value: '500K+' },
      { label: 'Avg Engagement', value: '8.2%' },
      { label: 'Followers', value: '+12K' },
    ],
    deliverables: ['Hook scripting', 'Motion-graphic editing', 'Weekly content calendar'],
    caseUrl: 'https://www.instagram.com/aryan_media_lab/',
  },
  {
    id: 'fashion-shopify-ads',
    channel: 'Meta & Google Ads',
    title: 'D2C Fashion Store — ₹0 to ₹3L/Month Revenue',
    client: 'Apparel & Jewellery Brand',
    summary:
      'Full Shopify funnel launch paired with conversion-focused creatives, retargeting ad sets, and landing optimization.',
    metrics: [
      { label: 'Monthly Rev', value: '₹3L+' },
      { label: 'Conv. Rate', value: '3.8%' },
      { label: 'Visitors/mo', value: '25K+' },
    ],
    deliverables: ['Shopify CRO', 'Meta Ads creative testing', 'Product page SEO'],
    caseUrl: 'https://www.instagram.com/reel/DXb7mjygZD2/',
  },
  {
    id: 'creator-scale',
    channel: 'Instagram Reels',
    title: 'Creator Growth — 2K to 80K Followers',
    client: 'Lifestyle Creator',
    summary:
      '90-day content pillar system producing 3 high-converting reels/week and unlocking recurring brand partnerships.',
    metrics: [
      { label: 'Followers', value: '+78K' },
      { label: 'Reach Lift', value: '12x' },
      { label: 'Impressions', value: '2M+' },
    ],
    deliverables: ['Content pillar strategy', 'Retention editing', 'Analytics tracking'],
  },
  {
    id: 'local-seo-gbp',
    channel: 'Google Business Profile',
    title: 'Local SEO & Google Business Profile Audit',
    client: 'Service & Studio Clients',
    summary:
      'Technical on-page SEO audits, Core Web Vitals optimization, and Google Business Profile local pack ranking.',
    metrics: [
      { label: 'Map Views', value: '+185%' },
      { label: 'Call Clicks', value: '3.2x' },
      { label: 'Audit Score', value: '96/100' },
    ],
    deliverables: ['Technical SEO audit', 'GBP category & citation setup', 'Local keyword targeting'],
  },
];

/* ==========================================================================
 * 5. COMING SOON / EXTRA SLOTS (Add new apps, links, or docs anytime)
 * ========================================================================== */
export const comingSoonSlots: ComingSoonSlot[] = [
  {
    id: 'ai-agent-pipeline',
    title: 'Production AI Agent Suite',
    category: 'AI Workflow',
    eta: 'In Progress',
    description:
      'Multi-step LLM workflow automation & RAG knowledge assistant. Drop live link into portfolioItems.ts once shipped.',
  },
  {
    id: 'next-client-site',
    title: 'Upcoming Client Web App',
    category: 'Website',
    eta: 'Slot Ready',
    description:
      'Add a new WebsiteProject entry in src/data/portfolioItems.ts to automatically spawn a new Bento widget.',
  },
];
