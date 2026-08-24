/** Extra long-form content per service — keeps listings lean, pages rich. */
export type ServiceDetails = {
  idealFor: string[];
  deliverables: string[];
  process: string[];
  extraParagraph: string;
};

export const serviceDetails: Record<string, ServiceDetails> = {
  "flutter-app-development": {
    idealFor: [
      "Startups validating an MVP across iOS & Android",
      "Businesses replacing slow dual-native roadmaps",
      "Teams needing clean architecture from day one",
    ],
    deliverables: [
      "Product discovery notes & feature roadmap",
      "Flutter app with documented modules",
      "API integration layer & error handling",
      "Store build guidance / release support",
    ],
    process: [
      "Discovery & scope freeze",
      "UX flows + UI direction",
      "Agile sprints with weekly demos",
      "QA, release, and handover docs",
    ],
    extraParagraph:
      "Flutter is our home ground. We focus on maintainable state management, predictable navigation, performance budgets, and UI fidelity so your app feels native without paying twice for engineering.",
  },
  "react-development": {
    idealFor: [
      "Marketing sites & product web apps",
      "Dashboards and client portals",
      "Teams wanting modern React / Next.js",
    ],
    deliverables: [
      "React / Next.js application",
      "Responsive UI & SEO metadata",
      "API / CMS integrations as needed",
      "Deploy-ready build & docs",
    ],
    process: [
      "Discovery & information architecture",
      "UI + component structure",
      "Build sprints with demos",
      "QA, launch, and handover",
    ],
    extraParagraph:
      "React and Next.js give you speed, SEO, and a maintainable frontend. We ship professional web products — not template clutter.",
  },
  "mobile-app-development": {
    idealFor: [
      "Founders choosing between Flutter / native",
      "Full mobile product from idea to stores",
      "Businesses needing Android + iOS together",
    ],
    deliverables: [
      "Stack recommendation & PRD inputs",
      "Mobile app build (Flutter or planned native path)",
      "QA across devices",
      "App Store & Play Store release support",
    ],
    process: ["Discovery", "Design", "Build", "Store deployment"],
    extraParagraph:
      "Mobile is more than screens — it’s architecture, QA, and store compliance. We run the full path so you launch with confidence.",
  },
  "wordpress-development": {
    idealFor: [
      "Business / brochure websites",
      "Blogs and content-heavy brands",
      "Teams that need easy content editing",
    ],
    deliverables: [
      "WordPress site (theme / blocks / Elementor as fit)",
      "Speed & SEO foundations",
      "Forms and lead capture",
      "Editor training notes",
    ],
    process: ["Sitemap & content plan", "Design", "Build & plugins", "Launch & handoff"],
    extraParagraph:
      "WordPress is ideal when your team needs to publish without developers. We keep it clean, fast, and secure — not plugin soup.",
  },
  "elementor-development": {
    idealFor: [
      "Marketing & landing page campaigns",
      "SMB sites that need visual editing",
      "Agencies needing fast page production",
    ],
    deliverables: [
      "Elementor page / site build",
      "Reusable section templates",
      "Mobile responsive polish",
      "Form / CTA wiring",
    ],
    process: ["Wire structure", "Design in Elementor", "Speed & QA", "Editor handoff"],
    extraParagraph:
      "Elementor shines when speed-to-publish matters. We keep layouts clean and reusable so your team can update pages without breaking the design.",
  },
  "shopify-development": {
    idealFor: [
      "D2C and retail brands",
      "Catalog relaunches on Shopify",
      "Stores needing theme + checkout polish",
    ],
    deliverables: [
      "Shopify theme setup / customization",
      "Collections & product templates",
      "Apps / payments guidance",
      "Launch checklist & training",
    ],
    process: ["Store mapping", "Theme & catalog", "Integrations", "Launch QA"],
    extraParagraph:
      "Shopify is built for selling. We focus on trust, clarity, and checkout friction — the moments that decide revenue.",
  },
  "webflow-development": {
    idealFor: [
      "Brand / marketing sites",
      "Design-led startups",
      "Teams wanting CMS without WordPress",
    ],
    deliverables: [
      "Custom Webflow site",
      "CMS collections",
      "Interactions & responsive QA",
      "Editor documentation",
    ],
    process: ["Sitemap & style", "Build in Webflow", "CMS & SEO", "Publish & handoff"],
    extraParagraph:
      "Webflow is excellent for polished marketing sites with client-editable CMS. We build structure first so interactions stay maintainable.",
  },
  "website-migration": {
    idealFor: [
      "Platform switches (WP / Shopify / Webflow / custom)",
      "Rebrands that need URL continuity",
      "Sites stuck on outdated stacks",
    ],
    deliverables: [
      "Migration plan & URL map",
      "Content / media transfer",
      "301 redirects",
      "Post-go-live QA report",
    ],
    process: ["Audit current site", "Map & migrate", "Redirects & SEO", "Cutover QA"],
    extraParagraph:
      "Migrations fail on forgotten URLs and broken forms. We treat cutover like a release — checklist, redirects, and verification.",
  },
  "ai-integrations": {
    idealFor: [
      "Apps needing assistants or smart search",
      "Support / FAQ automation",
      "Internal workflow AI features",
    ],
    deliverables: [
      "Use-case & prompt design",
      "LLM / AI API integration",
      "UI wiring (chat, tools, automation)",
      "Usage limits & basic safety controls",
    ],
    process: ["Define use case", "Prototype", "Integrate & harden", "Measure & iterate"],
    extraParagraph:
      "AI is useful when it solves a real workflow. We integrate models and tools with clear scope — not hype features nobody uses.",
  },
  "product-discovery-prd": {
    idealFor: [
      "Pre-build scoping for apps & websites",
      "Founders with ideas but unclear MVP",
      "Teams needing a written PRD before quotes",
    ],
    deliverables: [
      "Product Requirements Document (PRD)",
      "Prioritized feature backlog",
      "User stories & acceptance criteria",
      "Timeline + tech stack recommendation",
    ],
    process: ["Kickoff interviews", "Research & prioritization", "PRD draft", "Review & sign-off"],
    extraParagraph:
      "Building without a PRD is how budgets explode. Discovery turns assumptions into a shared blueprint before engineering starts.",
  },
  "app-store-deployment": {
    idealFor: [
      "Apps ready (or almost ready) for stores",
      "First-time Play / App Store publishers",
      "Teams stuck on review rejections",
    ],
    deliverables: [
      "Console / App Store Connect setup guidance",
      "Listing assets checklist",
      "Build upload & release support",
      "Review troubleshooting help",
    ],
    process: ["Account readiness", "Listing & assets", "Upload & testing tracks", "Production release"],
    extraParagraph:
      "Store publishing has its own checklist. We help you clear signing, metadata, privacy labels, and review so launch isn’t guesswork.",
  },
  "android-app-development": {
    idealFor: ["Consumer Android apps", "Retailer / field tools", "Play Store relaunches"],
    deliverables: [
      "Android-ready Flutter or platform build",
      "Play Console packaging support",
      "Crash & analytics wiring",
      "Device QA checklist",
    ],
    process: ["Requirements", "Build & integrate", "Device QA", "Play release"],
    extraParagraph:
      "Android fragmentation is real. We test critical paths across common device classes and keep release notes store-friendly.",
  },
  "ios-app-development": {
    idealFor: ["Premium consumer apps", "Subscription products", "US/EU market launches"],
    deliverables: [
      "iOS-polished UI implementation",
      "TestFlight distribution support",
      "App Store metadata guidance",
      "Privacy / permission flows",
    ],
    process: ["Scope", "UI polish", "TestFlight QA", "App Store submission support"],
    extraParagraph:
      "We treat Apple’s quality bar as a feature — spacing, motion, and review-friendly flows included.",
  },
  "web-development": {
    idealFor: ["Agency/marketing sites", "Product marketing pages", "Lightweight web apps"],
    deliverables: [
      "Responsive multi-page website",
      "SEO metadata & sitemap foundations",
      "Contact / lead capture flows",
      "Performance-minded frontend",
    ],
    process: ["Sitemap & content", "Design system", "Build", "Launch & analytics"],
    extraParagraph:
      "Your website should load fast, read clearly, and convert visitors into conversations — especially for foreign clients evaluating you in seconds.",
  },
  "ui-ux-design": {
    idealFor: ["New products", "Redesigns", "Founder-led teams without in-house design"],
    deliverables: [
      "User flows",
      "Wireframes for key screens",
      "High-fidelity UI",
      "Developer-ready specs",
    ],
    process: ["Research inputs", "Flows", "UI exploration", "Handoff"],
    extraParagraph:
      "Design is not decoration. We design for comprehension, trust, and the actions you need users to take.",
  },
  "api-integration": {
    idealFor: ["Apps needing payments/CRM/SMS", "Multi-system products", "Legacy API wrap-ups"],
    deliverables: [
      "Integration plan",
      "Secure client implementation",
      "Retry / error strategy",
      "Basic monitoring hooks",
    ],
    process: ["API audit", "Auth & contracts", "Implementation", "Edge-case QA"],
    extraParagraph:
      "Integrations fail in the edge cases. We design for timeouts, partial failures, and clear user messaging.",
  },
  "firebase-development": {
    idealFor: ["MVPs", "Realtime apps", "Auth-heavy products"],
    deliverables: [
      "Firebase project structure",
      "Security rules",
      "Auth + data models",
      "Functions where needed",
    ],
    process: ["Data modeling", "Rules & auth", "Client wiring", "Observability"],
    extraParagraph:
      "Firebase is powerful when structured early. We avoid spaghetti collections and insecure rules that become expensive later.",
  },
  "laravel-backend": {
    idealFor: ["Custom business logic", "Admin-heavy products", "Flutter + API architectures"],
    deliverables: [
      "REST API",
      "Auth & roles",
      "Admin capabilities",
      "Database schema & docs",
    ],
    process: ["Domain modeling", "API design", "Build", "Hardening & docs"],
    extraParagraph:
      "Laravel gives you speed without sacrificing structure — ideal when your Flutter app needs a serious server brain.",
  },
  "ecommerce-solutions": {
    idealFor: ["D2C brands", "Retailers", "Marketplace-style catalogs"],
    deliverables: [
      "Catalog & cart flows",
      "Checkout integration plan",
      "Order states",
      "Admin / retailer views",
    ],
    process: ["Commerce mapping", "UX for buy-flow", "Build", "Payment QA"],
    extraParagraph:
      "Commerce products succeed on trust and frictionless checkout. We obsess over those moments.",
  },
  "google-ads": {
    idealFor: ["Lead-gen businesses", "App / SaaS launches", "Local + national campaigns"],
    deliverables: [
      "Account & campaign structure",
      "Conversion tracking plan",
      "Ad copy frameworks",
      "Optimization cadence",
    ],
    process: ["Audit / setup", "Tracking", "Launch", "Weekly optimize"],
    extraParagraph:
      "We treat Google Ads as a measurement system first. If tracking is weak, creative tests mean nothing.",
  },
  "meta-ads": {
    idealFor: ["E-commerce", "Lead forms", "Brand awareness with conversion goals"],
    deliverables: [
      "Pixel / CAPI checklist",
      "Creative test matrix",
      "Audience structure",
      "Reporting rhythm",
    ],
    process: ["Offer clarity", "Creative + audiences", "Launch", "Iterate winners"],
    extraParagraph:
      "Meta rewards creative volume and learning speed. We set systems that improve every week instead of “set and forget.”",
  },
  seo: {
    idealFor: ["New sites", "Content-led brands", "International SEO foundations"],
    deliverables: [
      "Technical audit",
      "Keyword / page map",
      "On-page fixes",
      "Content recommendations",
    ],
    process: ["Audit", "Prioritize", "Implement", "Measure"],
    extraParagraph:
      "SEO is compounding work. We focus on durable technical and content foundations — not spammy shortcuts.",
  },
  "website-optimization": {
    idealFor: ["Slow sites", "Low converting pages", "Relaunch prep"],
    deliverables: [
      "Performance report",
      "UX friction list",
      "Prioritized fix plan",
      "Before/after metrics",
    ],
    process: ["Profile", "Fix critical path", "CRO tweaks", "Retest"],
    extraParagraph:
      "Sometimes you don’t need a new website — you need the current one to load faster and convert better.",
  },
  "qa-automation-testing": {
    idealFor: [
      "Apps heading to Play Store / App Store",
      "Teams that need regression without a full in-house QA org",
      "Flutter + web products with frequent releases",
    ],
    deliverables: [
      "Test plan & critical-path cases",
      "Automation suite (web and/or mobile)",
      "Release QA report",
      "Regression checklist for future sprints",
    ],
    process: ["Scope risk areas", "Write cases", "Automate smoke/regression", "Gate the release"],
    extraParagraph:
      "Automation is not a screenshot dump. We automate the flows that break revenue — auth, checkout, booking, and core dashboards — and keep a short manual pass for visual polish.",
  },
  "app-maintenance": {
    idealFor: ["Live apps", "Solo founders", "Teams without full-time mobile eng"],
    deliverables: [
      "Maintenance plan",
      "Update cadence",
      "Issue triage process",
      "Feature backlog grooming",
    ],
    process: ["Health check", "Stabilize", "Improve", "Release"],
    extraParagraph:
      "Apps decay without care — OS updates, library breaks, store policy changes. Maintenance keeps revenue features alive.",
  },
};

export function getServiceDetails(slug: string): ServiceDetails | undefined {
  return serviceDetails[slug];
}
