export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  featured?: boolean;
  category: "product" | "growth" | "support";
};

/**
 * All services live here.
 * /services/[slug] reads from this list — no duplicate page copy-paste.
 */
export const services: Service[] = [
  {
    slug: "flutter-app-development",
    title: "Flutter App Development",
    shortDescription:
      "Cross-platform mobile apps with native performance, clean architecture, and store-ready delivery.",
    longDescription:
      "We design and build production Flutter apps for startups and growing businesses. From product discovery to Play Store and App Store release, you get scalable code, polished UI, and a clear roadmap.",
    highlights: [
      "iOS + Android from one codebase",
      "Clean architecture & maintainable modules",
      "Firebase / REST / custom API ready",
      "App Store & Play Store publishing support",
    ],
    featured: true,
    category: "product",
  },
  {
    slug: "react-development",
    title: "React / Next.js Development",
    shortDescription:
      "Modern React and Next.js websites and web apps — fast, SEO-friendly, and production-grade.",
    longDescription:
      "We build professional React and Next.js experiences for marketing sites, dashboards, and product web apps. Expect clean components, strong performance, and a codebase your team can extend.",
    highlights: [
      "React + Next.js App Router",
      "SEO-ready pages and metadata",
      "API routes / headless integrations",
      "Responsive, accessible UI",
    ],
    featured: true,
    category: "product",
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    shortDescription:
      "Reliable Android experiences tailored for performance, UX, and Google Play requirements.",
    longDescription:
      "Whether you need a Flutter-powered Android build or platform-specific polish, we ship Android apps that feel fast, stable, and ready for real users.",
    highlights: [
      "Material-aligned UI patterns",
      "Performance & battery-aware builds",
      "Play Console release assistance",
      "Ongoing crash monitoring setup",
    ],
    category: "product",
  },
  {
    slug: "ios-app-development",
    title: "iOS App Development",
    shortDescription:
      "Smooth iOS apps with attention to Apple guidelines, motion, and device quality bars.",
    longDescription:
      "We deliver iOS-ready products with careful UI details, responsive layouts, and submission-friendly packaging so your launch on the App Store stays on track.",
    highlights: [
      "Human Interface–aware design",
      "TestFlight-friendly builds",
      "Secure auth & payments flows",
      "App Store listing guidance",
    ],
    category: "product",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "End-to-end mobile product engineering for Android, iOS, Flutter, and hybrid approaches.",
    longDescription:
      "Need a complete mobile product path? We help you choose the right stack — Flutter, React Native-ready planning, or native — then design, build, test, and publish.",
    highlights: [
      "Stack recommendation (Flutter / native)",
      "UX + engineering in one flow",
      "QA across real devices",
      "Store deployment included in plan",
    ],
    category: "product",
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortDescription:
      "Fast, SEO-friendly websites and web apps built with modern stacks and clean UX.",
    longDescription:
      "From marketing sites to product web apps, we build responsive experiences that load quickly, convert visitors, and stay easy to maintain — often with React/Next.js or WordPress depending on your needs.",
    highlights: [
      "React / Next.js or WordPress",
      "Mobile-first responsive layouts",
      "SEO foundations out of the box",
      "CMS / content workflows",
    ],
    category: "product",
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    shortDescription:
      "Business websites, blogs, and content-driven sites on WordPress — easy to manage, built clean.",
    longDescription:
      "We build and customize WordPress sites for companies that want editable content without complexity. Themes, plugins, speed, SEO basics, and secure hosting guidance included.",
    highlights: [
      "Custom theme / block setups",
      "Elementor or clean custom builds",
      "SEO + speed best practices",
      "Training for your content team",
    ],
    featured: true,
    category: "product",
  },
  {
    slug: "elementor-development",
    title: "Elementor Development",
    shortDescription:
      "Pixel-flexible WordPress sites with Elementor — landing pages, business sites, and conversion-focused layouts.",
    longDescription:
      "We design and build Elementor websites that look polished and stay editable for your team. From landing pages to multi-page business sites, with speed care and clean structure so pages don’t become a maintenance nightmare.",
    highlights: [
      "Landing pages & full sites",
      "Reusable templates / sections",
      "Mobile-first Elementor layouts",
      "Forms, CTAs & lead capture",
    ],
    category: "product",
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    shortDescription:
      "Shopify storefronts built for conversion — themes, apps, checkout polish, and launch support.",
    longDescription:
      "We set up and customize Shopify stores for brands that need a reliable commerce stack: theme work, product setup, apps, payments, and conversion-minded UX so shoppers can buy without friction.",
    highlights: [
      "Theme customization & sections",
      "Apps & payment setup guidance",
      "Collection / product UX polish",
      "Launch & handover training",
    ],
    featured: true,
    category: "product",
  },
  {
    slug: "webflow-development",
    title: "Webflow Development",
    shortDescription:
      "High-end marketing sites on Webflow — visual design control with clean structure and CMS.",
    longDescription:
      "We build Webflow sites for brands that want design quality without a heavy custom codebase. Interactions, CMS collections, SEO basics, and client-editable pages included.",
    highlights: [
      "Custom Webflow builds",
      "CMS collections & templates",
      "Interactions & responsive polish",
      "SEO & handoff for editors",
    ],
    featured: true,
    category: "product",
  },
  {
    slug: "website-migration",
    title: "Website Migration",
    shortDescription:
      "Move sites between WordPress, Shopify, Webflow, or custom stacks — with redirects, SEO, and zero drama.",
    longDescription:
      "Platform switches shouldn’t kill rankings or break forms. We migrate content, set up redirects, preserve SEO signals where possible, and re-test critical flows so the new site launches cleanly.",
    highlights: [
      "WordPress ↔ Shopify ↔ Webflow ↔ custom",
      "301 redirects & URL mapping",
      "Content & media transfer",
      "Post-migration QA checklist",
    ],
    category: "support",
  },
  {
    slug: "ai-integrations",
    title: "AI Integrations",
    shortDescription:
      "Chatbots, content helpers, search, and workflow AI wired into your apps and websites.",
    longDescription:
      "We integrate practical AI into real products — assistants, smart search, automation, and API-powered features — with clear prompts, safe defaults, and measurable use cases instead of buzzword demos.",
    highlights: [
      "Chat / support assistants",
      "OpenAI & modern LLM APIs",
      "Workflow & content automation",
      "Secure keys & usage controls",
    ],
    featured: true,
    category: "product",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Pixel-clear interfaces and user flows that make products feel simple and premium.",
    longDescription:
      "We map journeys, wireframe key screens, and craft high-fidelity UI so engineering and design stay aligned from day one — for mobile apps and websites.",
    highlights: [
      "User flow & wireframes",
      "High-fidelity UI in Figma",
      "Design systems & components",
      "Handoff ready for developers",
    ],
    category: "product",
  },
  {
    slug: "product-discovery-prd",
    title: "Product Discovery & PRD",
    shortDescription:
      "PRD, scope, and delivery blueprint before coding — so you don’t build the wrong product.",
    longDescription:
      "We run structured discovery to define problem, users, features, success metrics, and a Product Requirements Document (PRD). Ideal before Flutter, React, WordPress, or any custom build.",
    highlights: [
      "PRD / feature prioritization",
      "User stories & acceptance criteria",
      "Timeline and milestone plan",
      "Tech stack recommendation",
    ],
    category: "product",
  },
  {
    slug: "api-integration",
    title: "API Integration",
    shortDescription:
      "Secure connections between your app, backends, payments, and third-party services.",
    longDescription:
      "We integrate REST and third-party APIs with clear error handling, auth, and monitoring so your product stays dependable in production.",
    highlights: [
      "REST / GraphQL integrations",
      "Auth, webhooks & rate limits",
      "Payment & messaging providers",
      "Documented, testable clients",
    ],
    category: "product",
  },
  {
    slug: "firebase-development",
    title: "Firebase Development",
    shortDescription:
      "Auth, Firestore, Storage, Cloud Functions, and analytics wired for real products.",
    longDescription:
      "Firebase accelerates MVP and scale-up work. We structure data, security rules, and functions so your app stays secure as usage grows.",
    highlights: [
      "Auth & role-based access",
      "Firestore / Storage modeling",
      "Cloud Functions workflows",
      "Crashlytics & analytics setup",
    ],
    category: "product",
  },
  {
    slug: "laravel-backend",
    title: "Laravel Backend",
    shortDescription:
      "Robust APIs and admin systems with Laravel for apps that need a solid server layer.",
    longDescription:
      "We build Laravel backends that pair cleanly with Flutter, React, and mobile clients — APIs, dashboards, queues, and secure business logic included.",
    highlights: [
      "REST API architecture",
      "Admin panels & roles",
      "Queues, jobs & notifications",
      "MySQL / PostgreSQL ready",
    ],
    category: "product",
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    shortDescription:
      "Storefronts and commerce apps with catalogs, carts, payments, and order flows.",
    longDescription:
      "From Shopify and WooCommerce to mobile commerce apps, we deliver e-commerce experiences focused on conversion and reliable checkout.",
    highlights: [
      "Shopify / WooCommerce / custom",
      "Catalog, cart & checkout",
      "Payment gateway integration",
      "App + web commerce options",
    ],
    category: "product",
  },
  {
    slug: "app-store-deployment",
    title: "App Store & Play Store Deployment",
    shortDescription:
      "Publishing, listings, screenshots, and release setup for Apple App Store and Google Play.",
    longDescription:
      "We help you ship. From developer accounts and store listings to build uploads, review guidelines, TestFlight/internal testing, and production releases — deployment done properly.",
    highlights: [
      "Play Console & App Store Connect setup",
      "Listing copy, icons, screenshots",
      "Build signing & upload support",
      "Review rejection troubleshooting",
    ],
    category: "support",
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    shortDescription:
      "Search, Performance Max, and remarketing campaigns tuned for qualified traffic.",
    longDescription:
      "We plan, launch, and optimize Google Ads campaigns with clear conversion tracking so spend maps to leads and revenue — not vanity clicks.",
    highlights: [
      "Campaign structure & creatives",
      "Conversion tracking setup",
      "Keyword & audience strategy",
      "Weekly optimization loops",
    ],
    category: "growth",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    shortDescription:
      "Facebook and Instagram ads built for awareness, leads, and product sales.",
    longDescription:
      "Creative testing, audience refinement, and pixel-backed optimization help your Meta campaigns reach the right people at the right cost.",
    highlights: [
      "Feed, Stories & Reels ads",
      "Pixel & CAPI foundations",
      "Creative testing frameworks",
      "Lead & purchase campaigns",
    ],
    category: "growth",
  },
  {
    slug: "seo",
    title: "SEO",
    shortDescription:
      "Technical and content SEO that improves visibility without spammy shortcuts.",
    longDescription:
      "We fix crawl issues, strengthen on-page structure, and build content systems so your site earns durable organic traffic over time.",
    highlights: [
      "Technical SEO audits",
      "On-page & content strategy",
      "Local / international SEO",
      "Transparent monthly reporting",
    ],
    category: "growth",
  },
  {
    slug: "website-optimization",
    title: "Website Optimization",
    shortDescription:
      "Speed, Core Web Vitals, UX polish, and conversion improvements for live sites.",
    longDescription:
      "Already have a site? We profile performance, tighten UX friction, and improve conversion paths so visitors turn into conversations.",
    highlights: [
      "Core Web Vitals fixes",
      "UX / CRO improvements",
      "Asset & code performance",
      "Analytics-backed priorities",
    ],
    category: "growth",
  },
  {
    slug: "app-maintenance",
    title: "App Maintenance",
    shortDescription:
      "Updates, monitoring, bug fixes, and feature iterations after launch.",
    longDescription:
      "Launch is the start. We keep your Flutter, React, and web products healthy with dependency updates, crash triage, and planned feature releases.",
    highlights: [
      "Bug fixes & dependency updates",
      "Store compliance updates",
      "Performance monitoring",
      "Iterative feature delivery",
    ],
    category: "support",
  },
  {
    slug: "qa-automation-testing",
    title: "QA & Automation Testing",
    shortDescription:
      "Manual QA plus automated regression so releases stay stable on web and mobile.",
    longDescription:
      "We test what we ship. Nishank Sharma leads QA automation covering UI flows, API checks, and suites (Playwright / Appium / Flutter tests) so bugs are caught before Play Store, App Store, and production web releases.",
    highlights: [
      "Automation suites for web & mobile",
      "Regression + smoke before every release",
      "Play Store / App Store QA checklists",
      "Bug reports with repro steps",
    ],
    featured: true,
    category: "support",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getFeaturedServices(): Service[] {
  return services.filter((service) => service.featured);
}

/** Homepage / footer mix — featured first, then fill from catalog. */
export function getHomeServices(limit = 6): Service[] {
  const featured = getFeaturedServices();
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = services.filter((service) => !service.featured);
  return [...featured, ...rest].slice(0, limit);
}
