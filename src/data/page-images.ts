/** Page-level visuals — swap anytime with real photos. */
export const pageImages = {
  services: "/images/hd-phone.webp",
  servicesBanner: "/images/hd-workspace.webp",
  portfolio: "/images/hd-ecommerce.webp",
  portfolioBanner: "/images/hd-auction.webp",
  blog: "/images/hd-workspace.webp",
  blogBanner: "/images/hd-community.webp",
  contact: "/images/hd-hero.webp",
  contactSide: "/images/team-lead.webp",
  privacy: "/images/hd-hero.webp",
  terms: "/images/hd-workspace.webp",
} as const;

/** Map service category → visual */
export const serviceCategoryImages = {
  product: "/images/hd-phone.webp",
  growth: "/images/hd-workspace.webp",
  support: "/images/hd-retail.webp",
} as const;

export const serviceSlugImages: Record<string, string> = {
  "flutter-app-development": "/images/hd-phone.webp",
  "react-development": "/images/hd-workspace.webp",
  "mobile-app-development": "/images/hd-phone.webp",
  "android-app-development": "/images/hd-ecommerce.webp",
  "ios-app-development": "/images/hd-phone.webp",
  "web-development": "/images/hd-workspace.webp",
  "wordpress-development": "/images/hd-community.webp",
  "elementor-development": "/images/hd-workspace.webp",
  "shopify-development": "/images/hd-ecommerce.webp",
  "webflow-development": "/images/hd-hero.webp",
  "website-migration": "/images/hd-retail.webp",
  "ai-integrations": "/images/hd-healthcare.webp",
  "ui-ux-design": "/images/hd-community.webp",
  "product-discovery-prd": "/images/hd-hero.webp",
  "api-integration": "/images/hd-retail.webp",
  "firebase-development": "/images/hd-healthcare.webp",
  "laravel-backend": "/images/hd-workspace.webp",
  "ecommerce-solutions": "/images/hd-ecommerce.webp",
  "app-store-deployment": "/images/hd-retail.webp",
  "google-ads": "/images/hd-workspace.webp",
  "meta-ads": "/images/hd-community.webp",
  seo: "/images/hd-hero.webp",
  "website-optimization": "/images/hd-retail.webp",
  "app-maintenance": "/images/hd-phone.webp",
  "qa-automation-testing": "/images/hd-phone.webp",
};

export const processPageImages = {
  banner: "/images/hd-workspace.webp",
  side: "/images/hd-hero.webp",
} as const;
