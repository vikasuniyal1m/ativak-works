export type ProjectKind = "app" | "website" | "testing";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  image: string;
  status: "placeholder" | "live";
  client: string;
  liveUrl: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  challenge: string;
  solution: string;
  results: string[];
  timeline: string;
  role: string;
  kind?: ProjectKind;
};

export const kindLabel: Record<ProjectKind, string> = {
  app: "Mobile App",
  website: "Website",
  testing: "QA / Testing",
};

export function getProjectKind(project: Project): ProjectKind {
  if (project.kind) return project.kind;
  const haystack = `${project.category} ${project.stack.join(" ")} ${project.liveUrl}`.toLowerCase();
  if (haystack.includes("testing") || haystack.includes(" tdd") || haystack.includes("qa")) {
    return "testing";
  }
  if (haystack.includes("flutter") || haystack.includes("play.google")) {
    return "app";
  }
  return "website";
}

const webRole = "Website design, development, and launch";
const flutterRole = "Flutter development · UI implementation · API integration";

export const projects: Project[] = [
  {
    slug: "first-aide",
    title: "FIRST AIDE Healthcare App",
    client: "FIRST AIDE",
    category: "Flutter · Healthcare",
    liveUrl: "https://play.google.com/store/apps/details?id=com.firstaide.healthapplication",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.firstaide.healthapplication",
    description:
      "Cross-platform healthcare application on Flutter — product browsing, clinical UX, and a unified iOS + Android delivery path.",
    stack: ["Flutter", "Dart", "Firebase"],
    image: "/images/portfolio/first-aide.webp",
    status: "live",
    challenge:
      "Ship a trustworthy healthcare commerce experience on both iOS and Android without two native codebases.",
    solution:
      "Built a Flutter app with clean information architecture, API-ready flows, and a calm clinical UI system.",
    results: ["Live on Google Play", "Unified iOS + Android path", "Healthcare-ready product flows"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "first-aide-web",
    title: "First-Aid Pharmacy Website",
    client: "FIRST AIDE",
    category: "Website · Healthcare",
    liveUrl: "https://first.templateforwebsites.com/",
    kind: "website",
    description:
      "Live pharmacy storefront for First-Aid — location-based delivery, categories, brands, prescription upload, and medicine commerce.",
    stack: ["Web", "Ecommerce", "Pharmacy"],
    image: "/images/portfolio/first-aide-web.png",
    status: "live",
    challenge:
      "Give the pharmacy a web storefront that matches the mobile app: search, categories, and checkout confidence.",
    solution:
      "Shipped a full pharmacy website with location selection, brand shelves, featured products, and cart/checkout flows.",
    results: ["Live pharmacy storefront", "Category + brand browsing", "Prescription and delivery UX"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "fos-ecommerce",
    title: "FOS Production",
    client: "FOS Productions",
    category: "Flutter · Commerce",
    liveUrl: "https://play.google.com/store/apps/details?id=com.fosproduction.ecommerceapp",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.fosproduction.ecommerceapp",
    description:
      "Ecommerce app for FOS Production — fashion, wellness, and lifestyle shopping with catalogue, checkout, and order tracking.",
    stack: ["Flutter", "Ecommerce", "APIs"],
    image: "/images/portfolio/fos-ecommerce.webp",
    status: "live",
    challenge:
      "Give the community a native shopping experience, not only a website checkout.",
    solution:
      "Delivered a Flutter commerce app with product browsing and order-ready flows.",
    results: ["Live on Google Play", "Mobile commerce app", "Catalogue + order structure"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "medongo-cms",
    title: "ADK",
    client: "MedOnGo Health",
    category: "Flutter · Healthcare",
    liveUrl: "https://play.google.com/store/apps/details?id=com.medongo.cms.maharashtra",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.medongo.cms.maharashtra",
    description:
      "ADK (MedOnGo Smart Clinics) — Flutter clinic / CMS app for Maharashtra, live on Google Play.",
    stack: ["Flutter", "CMS", "Healthcare"],
    image: "/images/portfolio/adk.jpg",
    status: "live",
    challenge:
      "Put operational healthcare workflows on phones for field and clinic teams.",
    solution:
      "Built and published a Flutter CMS-style app tailored for the Maharashtra programme.",
    results: ["Live on Google Play", "Healthcare ops on mobile", "Published store listing"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "pharma-invoice-extractor",
    title: "Pharma Invoice Extractor",
    client: "Personal / product work",
    category: "Product · Flutter",
    liveUrl: "https://pharmainvoiceextractor.vercel.app",
    description:
      "Tool for extracting structured data from pharma invoices — web demo plus Flutter-oriented product work from the resume.",
    stack: ["Flutter", "Web", "Document AI"],
    image: "/images/portfolio/pharma-invoice-extractor.jpg",
    status: "live",
    challenge:
      "Turn messy invoice PDFs/images into usable structured data instead of manual typing.",
    solution:
      "Shipped a live extractor demo and product flow for invoice capture and parsing.",
    results: ["Live demo on Vercel", "Invoice capture workflow", "Structured output path"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "amaysing-shop",
    title: "Amaysing Shop",
    client: "Amaysing Shop",
    category: "Commerce · Web",
    liveUrl: "https://amaysingshop.com",
    description:
      "Live ecommerce storefront from the resume — catalogue, cart, and customer-facing shop.",
    stack: ["Web", "Ecommerce"],
    image: "/images/portfolio/amaysing-shop.jpg",
    status: "live",
    challenge:
      "Launch a shop customers can browse and buy from without a complicated admin story.",
    solution:
      "Delivered a live store at amaysingshop.com with commerce-ready browsing and checkout paths.",
    results: ["Live at amaysingshop.com", "Storefront presence", "Customer purchase path"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "shopify-commerce-brand",
    title: "Shopify Storefront",
    client: "D2C Brand",
    category: "Commerce · Shopify",
    liveUrl: "",
    description:
      "Conversion-focused Shopify store with custom theme sections, collections, and checkout polish.",
    stack: ["Shopify", "Theme Liquid", "Apps"],
    image: "/images/portfolio/shopify-commerce-brand.jpg",
    status: "placeholder",
    challenge:
      "Launch a reliable commerce storefront that looks on-brand and makes browsing → cart → checkout feel effortless.",
    solution:
      "Built a Shopify theme experience with clear collection UX, product templates, and a launch-ready commerce checklist.",
    results: ["Brand-aligned storefront", "Catalog and collection structure", "Launch-ready commerce checklist"],
    timeline: "Typical 3–6 weeks",
    role: "Shopify development · UX polish · launch support",
  },
  {
    slug: "webflow-marketing-site",
    title: "Webflow Marketing Site",
    client: "SaaS Brand",
    category: "Product · Webflow",
    liveUrl: "",
    description:
      "High-end marketing site on Webflow with CMS pages, interactions, and SEO foundations.",
    stack: ["Webflow", "CMS", "SEO"],
    image: "/images/portfolio/webflow-marketing-site.jpg",
    status: "placeholder",
    challenge:
      "Replace a dated brochure site with a design-led Webflow experience the marketing team can edit.",
    solution:
      "Structured sitemap, custom Webflow build, CMS collections, and responsive interaction polish.",
    results: ["Editable CMS-driven pages", "Faster marketing iteration", "Cleaner SEO page structure"],
    timeline: "Typical 3–5 weeks",
    role: "Webflow development · CMS · SEO basics",
  },
  {
    slug: "react-product-site",
    title: "React / Next.js Product Site",
    client: "Product Company",
    category: "Product · React",
    liveUrl: "",
    description:
      "Fast, SEO-ready product marketing site built with Next.js — lead capture and performance in mind.",
    stack: ["React", "Next.js", "TypeScript"],
    image: "/images/portfolio/react-product-site.jpg",
    status: "placeholder",
    challenge:
      "Need a modern product site that loads quickly, ranks cleanly, and converts visitors into demos.",
    solution:
      "Shipped a Next.js App Router site with strong metadata, responsive UI, and contact/lead flows.",
    results: ["Production-grade React frontend", "SEO metadata foundations", "Lead-ready conversion paths"],
    timeline: "Typical 4–8 weeks",
    role: "React/Next.js engineering · UI · forms",
  },
  {
    slug: "wordpress-elementor-site",
    title: "WordPress + Elementor Site",
    client: "Services Business",
    category: "Web · WordPress",
    liveUrl: "",
    description:
      "Editable business website on WordPress with Elementor layouts, forms, and speed-minded setup.",
    stack: ["WordPress", "Elementor", "SEO"],
    image: "/images/portfolio/wordpress-elementor-site.jpg",
    status: "placeholder",
    challenge:
      "Give a services company a professional site their team can update without calling a developer every week.",
    solution:
      "Built a clean WordPress + Elementor structure with reusable sections, lead forms, and editor handoff.",
    results: ["Self-serve content updates", "Lead capture forms live", "Mobile-first page layouts"],
    timeline: "Typical 2–4 weeks",
    role: "WordPress · Elementor · handoff",
  },
  {
    slug: "mugafi",
    title: "Mugafi",
    client: "Mugafi",
    category: "Product · Web",
    liveUrl: "https://mugafi.com/",
    description:
      "Product marketing site for a creative / AI storytelling platform — built to explain the product and convert visitors.",
    stack: ["Web", "Product", "SEO"],
    image: "/images/portfolio/mugafi.jpg",
    status: "live",
    challenge:
      "Present a modern product clearly so new visitors understand the offer and take the next step.",
    solution:
      "Shipped a live marketing site with strong branding, clear product narrative, and conversion-ready page structure.",
    results: ["Live at mugafi.com", "Product-first storytelling", "Launch-ready web presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "slideit",
    title: "Slideit App",
    client: "Slideit",
    category: "Product · App",
    liveUrl: "https://slideitapp.com/",
    description:
      "Marketing site for Slideit — app positioning, features, and download / enquiry paths on the web.",
    stack: ["Web", "App marketing"],
    image: "/images/portfolio/slideit.jpg",
    status: "live",
    challenge:
      "Give the app a public home that explains value quickly and sends users to the right action.",
    solution:
      "Built a focused product site with feature storytelling and clear calls to action.",
    results: ["Live at slideitapp.com", "App-oriented landing", "Public brand presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "mawahib",
    title: "Mawahib AI",
    client: "Mawahib",
    category: "Product · AI",
    liveUrl: "https://mawahib.ai/",
    description:
      "AI product website with a modern layout, service/product explanation, and lead-ready structure.",
    stack: ["Web", "AI", "Product"],
    image: "/images/portfolio/mawahib.jpg",
    status: "live",
    challenge:
      "Make an AI offering feel credible and easy to explore without a heavy, confusing homepage.",
    solution:
      "Designed and launched mawahib.ai as a clean product presence with clear sections and contact paths.",
    results: ["Live at mawahib.ai", "AI brand presence", "Lead-ready pages"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "crossbridge",
    title: "Crossbridge Estate",
    client: "Crossbridge",
    category: "Product · Real estate",
    liveUrl: "https://www.crossbridge.estate/",
    description:
      "Premium real-estate web presence for Crossbridge — listings-style storytelling and a high-end visual identity.",
    stack: ["Web", "Real estate"],
    image: "/images/portfolio/crossbridge.jpg",
    status: "live",
    challenge:
      "Match a luxury property brand with a site that feels premium and easy to browse.",
    solution:
      "Built a live estate website with strong visuals, structured content, and a polished public identity.",
    results: ["Live at crossbridge.estate", "Premium brand site", "Property-focused UX"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "tophills-travels",
    title: "Tophills Travels",
    client: "Tophills Travels",
    category: "Travel · Web",
    liveUrl: "https://tophillstravels.com/",
    description:
      "Travel company website for packages, enquiry, and destination storytelling.",
    stack: ["Web", "Travel"],
    image: "/images/portfolio/tophills-travels.jpg",
    status: "live",
    challenge:
      "Help travellers browse offerings and reach the team without a cluttered brochure site.",
    solution:
      "Launched a live travel site with destination/package structure and enquiry-ready pages.",
    results: ["Live at tophillstravels.com", "Travel enquiry flow", "Public booking presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "crafted-vacays",
    title: "Crafted Vacays",
    client: "Crafted Vacays",
    category: "Travel · Web",
    liveUrl: "https://craftedvacays.com/",
    description:
      "Vacation / travel brand site focused on crafted trips and visitor conversion.",
    stack: ["Web", "Travel"],
    image: "/images/portfolio/crafted-vacays.jpg",
    status: "live",
    challenge:
      "Stand out in travel with a site that feels curated rather than generic.",
    solution:
      "Delivered a live brand site for packages, story, and contact.",
    results: ["Live at craftedvacays.com", "Travel brand identity", "Enquiry-ready pages"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "ontario-glass",
    title: "Ontario Glass Supplies",
    client: "Ontario Glass Supplies",
    category: "Commerce · Web",
    liveUrl: "https://ontarioglasssupplies.ca/",
    description:
      "Canadian glass-supply business website for products, credibility, and customer enquiries.",
    stack: ["Web", "Commerce"],
    image: "/images/portfolio/ontario-glass.jpg",
    status: "live",
    challenge:
      "Give a B2B/B2C supply business a professional Canadian web storefront.",
    solution:
      "Built a live catalogue-style site with clear product/service presentation and contact paths.",
    results: ["Live at ontarioglasssupplies.ca", "Supply-business presence", "International client site"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "yogkulam",
    title: "Yogkulam",
    client: "Yogkulam",
    category: "Wellness · Web",
    liveUrl: "https://www.yogkulam.org/",
    description:
      "Yoga organisation website for programs, trust, and student outreach.",
    stack: ["Web", "Wellness"],
    image: "/images/portfolio/yogkulam.jpg",
    status: "live",
    challenge:
      "Present yoga programs in a calm, credible way that encourages enrolment or enquiry.",
    solution:
      "Launched yogkulam.org with program-focused pages and a wellness-first visual tone.",
    results: ["Live at yogkulam.org", "Program visibility", "Student-facing site"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "drishti-yogshala",
    title: "Drishti Yogshala",
    client: "Drishti Yogshala",
    category: "Wellness · Web",
    liveUrl: "https://drishtiyogshala.com/",
    description:
      "Yoga shala website for courses, retreats, and international student interest.",
    stack: ["Web", "Wellness"],
    image: "/images/portfolio/drishti-yogshala.jpg",
    status: "live",
    challenge:
      "Communicate teacher training / yoga offerings clearly to a global audience.",
    solution:
      "Built a live yogshala site with course-oriented structure and enquiry paths.",
    results: ["Live at drishtiyogshala.com", "Course-oriented site", "Wellness brand presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "ayurveda-heritage",
    title: "Ayurveda Heritage",
    client: "Ayurveda Heritage",
    category: "Wellness · Web",
    liveUrl: "https://www.ayurvedaheritage.org/",
    description:
      "Ayurveda organisation site for heritage, programs, and public information.",
    stack: ["Web", "Wellness"],
    image: "/images/portfolio/ayurveda-heritage.jpg",
    status: "live",
    challenge:
      "Give an Ayurveda institution a trustworthy public website.",
    solution:
      "Delivered a live informational site with heritage-focused content structure.",
    results: ["Live at ayurvedaheritage.org", "Institutional presence", "Program information"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "shivalik-classes",
    title: "Shivalik Classes",
    client: "Shivalik Classes",
    category: "Education · Web",
    liveUrl: "https://shivalikclasses.com/",
    description:
      "Coaching / classes website for courses, credibility, and student enquiries.",
    stack: ["Web", "Education"],
    image: "/images/portfolio/shivalik-classes.jpg",
    status: "live",
    challenge:
      "Help students and parents understand offerings and contact the institute easily.",
    solution:
      "Launched a live education site with course-oriented pages and lead capture.",
    results: ["Live at shivalikclasses.com", "Institute presence", "Enquiry-ready education site"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "sangyaan",
    title: "Sangyaan",
    client: "Sangyaan",
    category: "Education · Web",
    liveUrl: "https://sangyaan.in/",
    description:
      "Education / knowledge platform website for programs and outreach in India.",
    stack: ["Web", "Education"],
    image: "/images/portfolio/sangyaan.jpg",
    status: "live",
    challenge:
      "Publish a clear education brand online that students can trust.",
    solution:
      "Built sangyaan.in as a live education presence with structured content pages.",
    results: ["Live at sangyaan.in", "Education brand site", "Public program presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "cpctwale",
    title: "CPCTwale",
    client: "CPCTwale",
    category: "Education · Web",
    liveUrl: "https://cpctwale.com/",
    description:
      "Exam-prep / CPCT-oriented website for courses, resources, and student conversion.",
    stack: ["Web", "Education"],
    image: "/images/portfolio/cpctwale.jpg",
    status: "live",
    challenge:
      "Reach exam aspirants with a focused site that explains courses and next steps.",
    solution:
      "Launched cpctwale.com as a live education marketing site.",
    results: ["Live at cpctwale.com", "Exam-prep presence", "Student enquiry path"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "cccwale",
    title: "CCCWale",
    client: "CCCWale",
    category: "Education · Web",
    liveUrl: "https://cccwale.com/",
    description:
      "CCC exam-oriented education website for course information and student leads.",
    stack: ["Web", "Education"],
    image: "/images/portfolio/cccwale.jpg",
    status: "live",
    challenge:
      "Give CCC aspirants a simple, searchable public site.",
    solution:
      "Delivered a live education site with course messaging and contact flow.",
    results: ["Live at cccwale.com", "Exam-prep brand", "Lead-ready pages"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "toolweb",
    title: "Toolweb",
    client: "Toolweb",
    category: "Education · Web",
    liveUrl: "https://toolweb.in/",
    description:
      "Indian education / tools website for courses or digital tools with a public catalogue feel.",
    stack: ["Web", "Education"],
    image: "/images/portfolio/toolweb.jpg",
    status: "live",
    challenge:
      "Put tools/courses online in a way that is easy to browse on mobile.",
    solution:
      "Built toolweb.in as a live web presence with clear navigation and enquiry paths.",
    results: ["Live at toolweb.in", "Public catalogue presence", "Mobile-ready site"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "polat-global",
    title: "Polat Global",
    client: "Polat Global",
    category: "Commerce · Web",
    liveUrl: "https://polatglobal.com/",
    description:
      "International business website for Polat Global — English-language company presence.",
    stack: ["Web", "International"],
    image: "/images/portfolio/polat-global.jpg",
    status: "live",
    challenge:
      "Give an international brand a professional .com headquarters online.",
    solution:
      "Launched polatglobal.com as the primary global web identity.",
    results: ["Live at polatglobal.com", "Global brand site", "Company presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "polat-global-ru",
    title: "Polat Global RU",
    client: "Polat Global",
    category: "Commerce · Web",
    liveUrl: "https://polatglobal.ru/",
    description:
      "Russian-market site for Polat Global — localized public presence.",
    stack: ["Web", "International"],
    image: "/images/portfolio/polat-global-ru.jpg",
    status: "live",
    challenge:
      "Serve the RU audience with a dedicated domain, not just a translated page.",
    solution:
      "Delivered polatglobal.ru as a live localized company site.",
    results: ["Live at polatglobal.ru", "Localized market site", "Multi-domain delivery"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "polat-global-cafe",
    title: "Polat Global Cafe",
    client: "Polat Global",
    category: "Commerce · Web",
    liveUrl: "https://polatglobalcafe.com/",
    description:
      "Cafe / hospitality brand site in the Polat Global family.",
    stack: ["Web", "Hospitality"],
    image: "/images/portfolio/polat-global-cafe.jpg",
    status: "live",
    challenge:
      "Give the cafe brand its own web identity alongside the parent company.",
    solution:
      "Launched a dedicated live site for the cafe brand.",
    results: ["Live at polatglobalcafe.com", "Hospitality presence", "Brand-family site"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "jaambu",
    title: "Jaambu",
    client: "Jaambu",
    category: "Commerce · Web",
    liveUrl: "https://jaambu.in/",
    description:
      "Indian brand / commerce website for Jaambu with a public storefront presence.",
    stack: ["Web", "Commerce"],
    image: "/images/portfolio/jaambu.jpg",
    status: "live",
    challenge:
      "Launch a clean .in brand site that customers can find and contact.",
    solution:
      "Delivered jaambu.in as a live commercial web presence.",
    results: ["Live at jaambu.in", "Brand storefront", "Public catalogue presence"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "the-thekedaar",
    title: "The Thekedaar",
    client: "The Thekedaar",
    category: "Web · Services",
    liveUrl: "https://thethekedaar.in/",
    description:
      "Services / contracting brand website for The Thekedaar — work, trust, and leads.",
    stack: ["Web", "Services"],
    image: "/images/portfolio/the-thekedaar.jpg",
    status: "live",
    challenge:
      "Help a services brand look established online and collect enquiries.",
    solution:
      "Launched thethekedaar.in with service-oriented pages and contact flow.",
    results: ["Live at thethekedaar.in", "Services brand site", "Lead-ready pages"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "oroos",
    title: "Oroos",
    client: "Oroos",
    category: "Wellness · Web",
    liveUrl: "https://oroos.org/",
    description:
      "Organisation website for Oroos — mission, programs, and public information.",
    stack: ["Web", "Organisation"],
    image: "/images/portfolio/oroos.jpg",
    status: "live",
    challenge:
      "Publish an .org presence that feels trustworthy for visitors and partners.",
    solution:
      "Delivered oroos.org as a live organisational website.",
    results: ["Live at oroos.org", "Org presence", "Public information site"],
    timeline: "Delivered",
    role: webRole,
  },
  {
    slug: "ooulet",
    title: "Ooulet — Seller Platform",
    client: "Ooulet",
    category: "Flutter · Commerce",
    liveUrl: "",
    description:
      "Live 30+ module seller e-commerce app — payments, AI chat, image enhancement, TDD/golden tests, and EN/HI i18n.",
    stack: ["Flutter", "Payments", "AI", "TDD"],
    image: "/images/portfolio/ooulet.jpg",
    status: "live",
    challenge:
      "Give sellers one production app covering catalogue, payments, and support instead of scattered tools.",
    solution:
      "Shipped a modular Flutter seller platform with 3 payment gateways + webhooks, an AI assistant, and bilingual UI.",
    results: ["30+ modules live", "Razorpay / Cashfree / PhonePe", "AI chat + image enhancement"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "earneasy",
    title: "EarnEasy — Refer & Earn",
    client: "EarnEasy",
    category: "Flutter · Product",
    liveUrl: "",
    description:
      "30+ partner reward platform with dual user/admin dashboards, ads, and rule-based Razorpay/UPI payouts.",
    stack: ["Flutter", "Razorpay", "UPI", "Ads"],
    image: "/images/portfolio/earneasy.jpg",
    status: "live",
    challenge:
      "Run partner rewards at scale with clear user and admin views and reliable payouts.",
    solution:
      "Built dual dashboards, Unity/Facebook ads, and rule-based Razorpay/UPI payouts in Flutter.",
    results: ["30+ partner rewards", "User + admin dashboards", "Razorpay / UPI payouts"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "finpay",
    title: "FinPay — UPI Wallet",
    client: "FinPay",
    category: "Flutter · Fintech",
    liveUrl: "",
    description:
      "Offline-first fintech wallet — UPI deep-link payments, biometric auth, and SQLite sync.",
    stack: ["Flutter", "UPI", "SQLite", "Biometrics"],
    image: "/images/portfolio/finpay.jpg",
    status: "live",
    challenge:
      "Let users pay even when the network drops, without losing wallet state.",
    solution:
      "Designed an offline-first Flutter wallet with UPI deep links, biometric unlock, and SQLite sync.",
    results: ["Offline-first wallet", "UPI deep-link payments", "Biometric auth"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "fos-messenger",
    title: "FOS Messenger",
    client: "FOS Productions",
    category: "Flutter · App",
    liveUrl: "https://play.google.com/store/apps/details?id=com.fruitsofspirit.android",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.fruitsofspirit.android",
    appStoreUrl: "https://apps.apple.com/us/app/fos-messenger/id6757640264",
    description:
      "FOS Messenger — faith-focused chat and devotionals for the Fruits of the Spirit community. Live on Google Play and the App Store.",
    stack: ["Flutter", "Firebase", "Chat"],
    image: "/images/portfolio/fos-messenger.webp",
    kind: "app",
    status: "live",
    challenge:
      "Add a dedicated messenger beside the community and commerce apps.",
    solution:
      "Shipped FOS Messenger as a Flutter chat client published on Play Store.",
    results: ["Live on Google Play", "Live on the App Store", "Realtime messaging"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "oro-os",
    title: "ORO OS",
    client: "Leonidas Technologies",
    category: "Flutter · Hospitality",
    liveUrl: "https://play.google.com/store/apps/details?id=com.oroos",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.oroos",
    description:
      "Hotel management app for partner properties — rooms, services, maintenance, and guest booking. Live on Google Play.",
    stack: ["Flutter", "Hotel", "Play Store"],
    image: "/images/portfolio/oro-os-logo.jpg",
    kind: "app",
    status: "live",
    challenge:
      "Give partner hotels a simple mobile way to manage rooms, services, and bookings.",
    solution:
      "Shipped ORO OS as a Flutter hotel-ops app published on Google Play.",
    results: ["Live on Google Play", "Room + service management", "Partner hotel booking flow"],
    timeline: "Delivered",
    role: flutterRole,
  },
  {
    slug: "jiffy-fuels",
    title: "Jiffy Fuels",
    client: "Jiffy Fuels Pvt Ltd",
    category: "Flutter · On-demand",
    liveUrl: "",
    description:
      "Fuel-on-demand app — live GPS tracking, driver dispatch, and payments; shipped solo.",
    stack: ["Flutter", "Maps", "Payments", "GPS"],
    image: "/images/portfolio/jiffy-fuels.jpg",
    status: "live",
    challenge:
      "Let customers order fuel with live tracking and driver dispatch in one mobile app.",
    solution:
      "Delivered the full Flutter app solo — maps, dispatch, and payment flows through Play Store.",
    results: ["Live on Play Store", "GPS + driver dispatch", "Payments in-app"],
    timeline: "Jan 2022 – Dec 2022",
    role: flutterRole,
  },
  {
    slug: "dating-app",
    title: "Dating App",
    client: "Damn Technologies",
    category: "Flutter · Social",
    liveUrl: "",
    description:
      "Complete dating app from onboarding to realtime matching and chat, with FCM and premium subscriptions.",
    stack: ["Flutter", "GraphQL", "FCM", "Payments"],
    image: "/images/portfolio/dating-app.jpg",
    status: "live",
    challenge:
      "Launch a full dating product — not just screens, but matching, chat, and paid tiers.",
    solution:
      "Built onboarding through realtime matching and chat, with GraphQL, FCM, and premium payments.",
    results: ["Full dating flow shipped", "Realtime match + chat", "Premium subscriptions"],
    timeline: "Jul 2025 – Dec 2025",
    role: flutterRole,
  },
  {
    slug: "ai-store-builder",
    title: "AI Store Builder",
    client: "Digital Umbrella",
    category: "Flutter · Product",
    liveUrl: "",
    description:
      "AI platform that generates complete e-commerce websites in under 60 seconds — GraphQL, OpenAI, Gemini, CI/CD.",
    stack: ["Flutter", "GraphQL", "OpenAI", "Gemini"],
    image: "/images/portfolio/ai-store-builder.jpg",
    status: "live",
    challenge:
      "Let merchants go from idea to a live storefront in under a minute.",
    solution:
      "Built an AI-powered Flutter platform with GraphQL subscriptions, OpenAI/Gemini product data, and Play Store CI/CD.",
    results: ["Stores in under 60 seconds", "GraphQL realtime", "OpenAI + Gemini"],
    timeline: "Jan 2026 – Present",
    role: flutterRole,
  },
  {
    slug: "ooulet-tdd",
    title: "Ooulet — TDD & Golden Tests",
    client: "Ooulet",
    category: "Testing · Flutter",
    kind: "testing",
    liveUrl: "",
    description:
      "QA layer for the Ooulet seller app — TDD, widget/golden tests, Mocktail, and regression coverage before Play Store releases.",
    stack: ["TDD", "Golden tests", "Mocktail", "Flutter"],
    image: "/images/portfolio/ooulet.jpg",
    status: "live",
    challenge:
      "A 30+ module seller app cannot ship on gut feel — payments and UI had to stay stable across releases.",
    solution:
      "Set up TDD with widget and golden tests so catalogue, checkout, and AI features were caught before store upload.",
    results: ["Golden test coverage", "Safer payment regressions", "Release-ready CI checks"],
    timeline: "Delivered",
    role: "Flutter QA · TDD · golden tests",
  },
  {
    slug: "payment-gateway-qa",
    title: "Payment Gateway QA",
    client: "Ooulet / EarnEasy / FinPay",
    category: "Testing · Payments",
    kind: "testing",
    liveUrl: "",
    description:
      "End-to-end testing for Razorpay, Cashfree, PhonePe, UPI, and webhook flows — success, failure, and retry paths.",
    stack: ["Razorpay", "Cashfree", "PhonePe", "Webhooks"],
    image: "/images/portfolio/finpay.jpg",
    status: "live",
    challenge:
      "Three gateways plus UPI meant money bugs were expensive if they reached production.",
    solution:
      "Mapped webhook cases, payouts, and failed payments into repeatable QA checks across the Flutter apps.",
    results: ["3 gateways verified", "Webhook retry coverage", "UPI payout checks"],
    timeline: "Delivered",
    role: "Payment QA · webhooks · UPI",
  },
  {
    slug: "play-store-release-qa",
    title: "Play Store Release QA",
    client: "FOS · Jiffy Fuels · ORO OS",
    category: "Testing · Release",
    kind: "testing",
    liveUrl: "",
    description:
      "Store-release QA for 5 live Play Store apps — internal testing tracks, regression, and CI/CD before production rollout.",
    stack: ["Play Console", "CI/CD", "Regression", "Sentry"],
    image: "/images/portfolio/qa-release-placeholder.jpg",
    status: "placeholder",
    challenge:
      "Multiple live apps needed a repeatable go-live checklist, not ad-hoc uploads.",
    solution:
      "Ran internal testing tracks, crash monitoring with Sentry, and release QA before each Play Store push.",
    results: ["5 apps live on Play Store", "CI/CD release path", "Crash monitoring"],
    timeline: "Ongoing",
    role: "Release QA · Play Console · CI/CD",
  },
  {
    slug: "healthcare-app-qa",
    title: "Healthcare App QA",
    client: "Healthcare product",
    category: "Testing · Healthcare",
    kind: "testing",
    liveUrl: "",
    description:
      "QA for patient + clinic Flutter apps — face detection / biometric identity, admin dashboard, and zero-downtime Android → Flutter migration checks.",
    stack: ["QA", "Biometrics", "Face detection", "Flutter"],
    image: "/images/portfolio/qa-healthcare-placeholder.jpg",
    status: "placeholder",
    challenge:
      "Clinical identity and a native-to-Flutter migration could not break for patients or staff.",
    solution:
      "Tested biometric/face flows, admin dashboard paths, and migration cutover with no downtime.",
    results: ["Identity flows verified", "Zero-downtime migration QA", "Patient + staff coverage"],
    timeline: "Jun 2023 – Jul 2025",
    role: "Healthcare QA · biometrics · migration",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
