import { services } from "@/data/services";

export type ServiceGroup = {
  title: string;
  description: string;
  slugs: string[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Mobile",
    description: "Flutter, Android, iOS, and store deployment.",
    slugs: [
      "flutter-app-development",
      "mobile-app-development",
      "android-app-development",
      "ios-app-development",
      "app-store-deployment",
      "app-maintenance",
    ],
  },
  {
    title: "Web & Commerce",
    description: "React, WordPress, Elementor, Shopify, Webflow, migrations.",
    slugs: [
      "react-development",
      "web-development",
      "wordpress-development",
      "elementor-development",
      "shopify-development",
      "webflow-development",
      "website-migration",
      "ecommerce-solutions",
    ],
  },
  {
    title: "Product Systems",
    description: "PRD, UI/UX, AI, APIs, Firebase, and Laravel backends.",
    slugs: [
      "product-discovery-prd",
      "ui-ux-design",
      "ai-integrations",
      "api-integration",
      "firebase-development",
      "laravel-backend",
    ],
  },
  {
    title: "Growth",
    description: "Paid and organic channels that turn attention into pipeline.",
    slugs: ["google-ads", "meta-ads", "seo", "website-optimization"],
  },
];

export function getGroupedServices() {
  return serviceGroups.map((group) => ({
    ...group,
    items: group.slugs
      .map((slug) => services.find((service) => service.slug === slug))
      .filter((service): service is NonNullable<typeof service> => Boolean(service)),
  }));
}
