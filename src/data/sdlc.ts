/**
 * Full Software Development Life Cycle (SDLC) used for apps & websites.
 * Shown on /process — replace examples with your real templates later.
 */
export const sdlcStages = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery & Requirements",
    summary: "Understand the problem, users, and business goals before writing code.",
    deliverables: [
      "Stakeholder interviews / kickoff notes",
      "Problem statement & success metrics",
      "Feature wishlist → prioritized backlog",
      "Risks, assumptions, constraints",
    ],
  },
  {
    id: "prd",
    step: "02",
    title: "PRD & Planning",
    summary:
      "Turn ideas into a Product Requirements Document and a realistic delivery plan.",
    deliverables: [
      "PRD (goals, scope, out-of-scope)",
      "User stories & acceptance criteria",
      "Sitemap / app information architecture",
      "Milestone plan & timeline estimate",
      "Recommended tech stack (Flutter / React / Shopify / WordPress / Webflow…)",
    ],
  },
  {
    id: "design",
    step: "03",
    title: "UI/UX Design",
    summary: "Design flows and interfaces so development starts with clarity.",
    deliverables: [
      "User flows & wireframes",
      "High-fidelity UI (Figma)",
      "Design system / components",
      "Developer handoff specs",
    ],
  },
  {
    id: "architecture",
    step: "04",
    title: "Architecture & Setup",
    summary: "Set foundations so the product can scale without rewrites.",
    deliverables: [
      "Repo & environment setup",
      "App/web architecture decisions",
      "API contracts / data models",
      "CI basics & coding standards",
    ],
  },
  {
    id: "development",
    step: "05",
    title: "Development",
    summary: "Build in sprints with visible progress every week.",
    deliverables: [
      "Flutter / React / Shopify / WordPress / Webflow implementation",
      "Backend / Firebase / Laravel as needed",
      "Integrations (payments, auth, APIs)",
      "Weekly demo builds (Flutter / React / Shopify / WordPress / Webflow)",
    ],
  },
  {
    id: "qa",
    step: "06",
    title: "Testing & QA",
    summary: "Verify quality across devices, browsers, and critical user paths.",
    deliverables: [
      "Functional & regression testing",
      "Device / browser QA checklist",
      "Bug triage & fixes",
      "Release candidate sign-off",
    ],
  },
  {
    id: "deployment",
    step: "07",
    title: "Deployment",
    summary: "Ship to production — web hosting and/or mobile stores.",
    deliverables: [
      "Website go-live (domain, SSL, hosting)",
      "Google Play Console release",
      "Apple App Store / TestFlight release",
      "Store listing assets & review support",
      "Analytics / pixels / basic monitoring",
    ],
  },
  {
    id: "maintenance",
    step: "08",
    title: "Maintenance & Iteration",
    summary: "Keep the product healthy and improve after launch.",
    deliverables: [
      "Bug fixes & OS/store updates",
      "Performance monitoring",
      "Feature iterations from roadmap",
      "Optional ads/SEO growth support",
    ],
  },
] as const;

export const prdSections = [
  {
    title: "1. Overview",
    items: ["Product vision", "Problem statement", "Target users", "Success metrics (KPIs)"],
  },
  {
    title: "2. Scope",
    items: ["In-scope features (MVP)", "Out-of-scope / later phases", "Assumptions & dependencies"],
  },
  {
    title: "3. Requirements",
    items: ["User stories", "Acceptance criteria", "User flows", "Edge cases & permissions"],
  },
  {
    title: "4. Design & Tech",
    items: ["Wireframes / UI references", "Tech stack choice", "Integrations list", "Non-functional needs (speed, security)"],
  },
  {
    title: "5. Delivery",
    items: ["Milestones", "Timeline estimate", "Roles & responsibilities", "Launch checklist (web / stores)"],
  },
] as const;

export const deploymentChecklist = [
  {
    platform: "Website",
    items: ["Domain + DNS", "SSL/HTTPS", "Hosting / Vercel / server", "SEO basics", "Analytics"],
  },
  {
    platform: "Google Play Store",
    items: [
      "Play Console account",
      "App signing",
      "Store listing + screenshots",
      "Internal / closed testing",
      "Production release",
    ],
  },
  {
    platform: "Apple App Store",
    items: [
      "Apple Developer account",
      "App Store Connect setup",
      "TestFlight testing",
      "Privacy labels & metadata",
      "App Review submission",
    ],
  },
  {
    platform: "Shopify / Webflow / WordPress",
    items: [
      "Theme / site publish",
      "Domain + SSL",
      "Apps / plugins essentials",
      "Editor handoff",
      "Analytics & pixels",
    ],
  },
] as const;
