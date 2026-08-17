export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  image: string;
  status: "placeholder" | "live";
  client: string;
  challenge: string;
  solution: string;
  results: string[];
  timeline: string;
  role: string;
};

/**
 * Replace images + copy with real case studies later.
 * Mix of mobile, commerce, and web platforms for a professional agency portfolio.
 */
export const projects: Project[] = [
  {
    slug: "first-aide",
    title: "Healthcare Application",
    client: "FIRST AIDE",
    category: "Healthcare · Flutter",
    description:
      "A healthcare commerce-style platform experience focused on trust, clarity, and smooth mobile shopping flows.",
    stack: ["Flutter", "Laravel", "Firebase"],
    image: "/images/hd-healthcare.webp",
    status: "placeholder",
    challenge:
      "Build a mobile-first healthcare commerce experience that feels trustworthy, easy to navigate, and ready for catalog + order workflows.",
    solution:
      "Designed and engineered a Flutter app with clean information architecture, role-ready API integration points, and a calm clinical UI system.",
    results: [
      "Unified iOS + Android delivery path",
      "Commerce-ready product browsing structure",
      "Scalable Flutter + backend foundation",
    ],
    timeline: "8–12 weeks (typical)",
    role: "Product engineering · UI implementation · API integration",
  },
  {
    slug: "fruits-of-spirit",
    title: "Community Platform",
    client: "Fruits of Spirit",
    category: "Community · Flutter",
    description:
      "Community app experience for connection, content, and engagement — built to grow with active members.",
    stack: ["Flutter", "Firebase", "APIs"],
    image: "/images/hd-community.webp",
    status: "placeholder",
    challenge:
      "Create a welcoming community product where members can engage with content and stay connected without a heavy learning curve.",
    solution:
      "Shipped a Flutter community experience with feed-style navigation, Firebase-backed foundations, and engagement-focused UI patterns.",
    results: [
      "Cross-platform community app shell",
      "Realtime-ready architecture",
      "Clear paths for posts and member activity",
    ],
    timeline: "6–10 weeks (typical)",
    role: "Flutter development · Firebase setup · UX flows",
  },
  {
    slug: "shopify-commerce-brand",
    title: "Shopify Storefront",
    client: "D2C Brand",
    category: "E-commerce · Shopify",
    description:
      "Conversion-focused Shopify store with custom theme sections, collections, and checkout polish.",
    stack: ["Shopify", "Theme Liquid", "Apps"],
    image: "/images/hd-ecommerce.webp",
    status: "placeholder",
    challenge:
      "Launch a reliable commerce storefront that looks on-brand and makes browsing → cart → checkout feel effortless.",
    solution:
      "Built a Shopify theme experience with clear collection UX, product templates, and payment/app setup guidance for go-live.",
    results: [
      "Brand-aligned storefront",
      "Catalog and collection structure",
      "Launch-ready commerce checklist",
    ],
    timeline: "3–6 weeks (typical)",
    role: "Shopify development · UX polish · launch support",
  },
  {
    slug: "webflow-marketing-site",
    title: "Webflow Marketing Site",
    client: "SaaS Brand",
    category: "Marketing · Webflow",
    description:
      "High-end marketing site on Webflow with CMS pages, interactions, and SEO foundations.",
    stack: ["Webflow", "CMS", "SEO"],
    image: "/images/hd-workspace.webp",
    status: "placeholder",
    challenge:
      "Replace a dated brochure site with a design-led Webflow experience the marketing team can edit.",
    solution:
      "Structured sitemap, custom Webflow build, CMS collections for blogs/features, and responsive interaction polish.",
    results: [
      "Editable CMS-driven pages",
      "Faster marketing iteration",
      "Cleaner SEO page structure",
    ],
    timeline: "3–5 weeks (typical)",
    role: "Webflow development · CMS · SEO basics",
  },
  {
    slug: "react-product-site",
    title: "React / Next.js Product Site",
    client: "Product Company",
    category: "Web · React",
    description:
      "Fast, SEO-ready product marketing site built with Next.js — lead capture and performance in mind.",
    stack: ["React", "Next.js", "TypeScript"],
    image: "/images/hd-hero.webp",
    status: "placeholder",
    challenge:
      "Need a modern product site that loads quickly, ranks cleanly, and converts visitors into demos.",
    solution:
      "Shipped a Next.js App Router site with strong metadata, responsive UI, and contact/lead flows.",
    results: [
      "Production-grade React frontend",
      "SEO metadata foundations",
      "Lead-ready conversion paths",
    ],
    timeline: "4–8 weeks (typical)",
    role: "React/Next.js engineering · UI · forms",
  },
  {
    slug: "wordpress-elementor-site",
    title: "WordPress + Elementor Site",
    client: "Services Business",
    category: "Business · WordPress",
    description:
      "Editable business website on WordPress with Elementor layouts, forms, and speed-minded setup.",
    stack: ["WordPress", "Elementor", "SEO"],
    image: "/images/hd-retail.webp",
    status: "placeholder",
    challenge:
      "Give a services company a professional site their team can update without calling a developer every week.",
    solution:
      "Built a clean WordPress + Elementor structure with reusable sections, lead forms, and editor training.",
    results: [
      "Self-serve content updates",
      "Lead capture forms live",
      "Mobile-first page layouts",
    ],
    timeline: "2–4 weeks (typical)",
    role: "WordPress · Elementor · handoff",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
