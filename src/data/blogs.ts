export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author: string;
  image: string;
  /** Short article body paragraphs for /blog/[slug] */
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "flutter-vs-native-for-startups",
    title: "Flutter vs Native for Startups: When Cross-Platform Wins",
    excerpt:
      "A practical decision framework for founders choosing between Flutter and dual native teams — cost, speed, and long-term maintainability.",
    date: "17 Feb 2026",
    category: "Flutter",
    author: "Ativak Works",
    image: "/images/hd-phone.webp",
    content: [
      "Most early-stage products don’t need two separate native teams. Flutter wins when you want one codebase, consistent UI, and a faster path to both App Store and Play Store.",
      "Choose native when you depend on bleeding-edge platform APIs, heavy AR/camera pipelines, or a team already deep in Swift/Kotlin with no Flutter capacity.",
      "A practical rule: if your MVP is forms, catalogs, auth, payments, and dashboards — Flutter is usually the smarter spend. Revisit native only when a specific feature forces it.",
    ],
  },
  {
    slug: "shopify-vs-woocommerce",
    title: "Shopify vs WooCommerce: Which Store Stack Fits Your Brand?",
    excerpt:
      "When Shopify wins on speed-to-launch, when WordPress/WooCommerce still makes sense, and how migrations usually go wrong.",
    date: "12 Mar 2026",
    category: "Commerce",
    author: "Ativak Works",
    image: "/images/hd-ecommerce.webp",
    content: [
      "Shopify is usually faster to launch and easier to maintain for D2C brands that want payments, inventory, and apps without babysitting servers.",
      "WooCommerce still fits when you already live in WordPress, need deep custom checkout logic, or want full hosting control — at the cost of more plugin and security overhead.",
      "Migrations fail when URL maps and redirects are skipped. Plan product URLs, collections, and 301s before cutover day.",
    ],
  },
  {
    slug: "webflow-or-nextjs",
    title: "Webflow or Next.js for Marketing Sites?",
    excerpt:
      "Design control vs engineering flexibility — a simple guide for founders picking a web platform.",
    date: "28 Mar 2026",
    category: "Web",
    author: "Ativak Works",
    image: "/images/hd-workspace.webp",
    content: [
      "Webflow is excellent when marketing owns the site and you want high-quality visual design with a CMS — without standing up a full frontend team.",
      "Next.js / React wins when you need custom product UX, auth-gated pages, complex integrations, or a long-term engineering-owned codebase.",
      "Many teams start on Webflow for launch speed, then move key product surfaces to Next.js later. That’s fine — just plan SEO and redirects.",
    ],
  },
  {
    slug: "website-migration-checklist",
    title: "Website Migration Checklist (SEO-Safe Cutover)",
    excerpt:
      "URL maps, 301s, forms, analytics, and the QA steps that stop migrations from tanking rankings.",
    date: "05 Apr 2026",
    category: "Migration",
    author: "Ativak Works",
    image: "/images/hd-retail.webp",
    content: [
      "Export a full URL inventory of the old site. Map every important page to a new destination before touching DNS.",
      "Set 301 redirects, verify forms and thank-you pages, reinstall analytics/pixels, and re-submit the sitemap after go-live.",
      "Run a cutover QA: mobile layout, checkout/lead flows, broken links, and Search Console coverage in the first 48 hours.",
    ],
  },
  {
    slug: "ai-integrations-that-ship",
    title: "AI Integrations That Actually Ship (Not Demos)",
    excerpt:
      "Chat assistants, smart search, and workflow automation — scoped use cases, safety basics, and measuring value.",
    date: "18 Apr 2026",
    category: "AI",
    author: "Ativak Works",
    image: "/images/hd-healthcare.webp",
    content: [
      "Start with one workflow: support FAQs, internal search, content drafts, or lead qualification — not a vague “AI everywhere” roadmap.",
      "Wire the model behind clear prompts, rate limits, logging, and a fallback when the API fails. Users should never see a dead end.",
      "Measure success with resolution rate, time saved, or conversion lift — not demo wow-factor.",
    ],
  },
  {
    slug: "prd-before-you-build",
    title: "Why a PRD Saves Budget Before You Write Code",
    excerpt:
      "What belongs in a Product Requirements Document and how discovery prevents the wrong MVP.",
    date: "02 May 2026",
    category: "Process",
    author: "Ativak Works",
    image: "/images/hd-hero.webp",
    content: [
      "A PRD forces clarity: problem, users, in-scope MVP, out-of-scope, success metrics, and acceptance criteria.",
      "Without it, teams build assumptions. Rework shows up mid-sprint when stakeholders finally see the wrong screens.",
      "Discovery doesn’t slow you down — it stops you from paying twice for the same product.",
    ],
  },
  {
    slug: "google-ads-for-app-launches",
    title: "Google Ads Setup Checklist for App & SaaS Launches",
    excerpt:
      "Conversion tracking, campaign structure, and landing page basics that stop budget leaks in the first 30 days.",
    date: "23 May 2026",
    category: "Growth",
    author: "Ativak Works",
    image: "/images/hd-workspace.webp",
    content: [
      "Fix tracking first: conversions, app events, or CRM lead status must be trustworthy before you scale spend.",
      "Keep early structure simple — Search + remarketing or a focused Performance Max — and write landing pages that match the ad promise.",
      "Review search terms and creative weekly. Most launch waste comes from broad match and weak post-click UX.",
    ],
  },
  {
    slug: "seo-for-product-sites",
    title: "SEO Foundations for Product & Commerce Websites",
    excerpt:
      "Technical SEO, page structure, and content systems that help apps, Shopify stores, and SaaS sites get discovered.",
    date: "20 May 2026",
    category: "SEO",
    author: "Ativak Works",
    image: "/images/hd-community.webp",
    content: [
      "Cover the basics: crawlable pages, clean titles/meta, sitemap, HTTPS, and Core Web Vitals that don’t punish mobile users.",
      "Map one primary intent per page — product, use-case, comparison, or blog — instead of stuffing keywords everywhere.",
      "For Shopify and marketing sites, collection/category architecture and internal links often matter more than another plugin.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
