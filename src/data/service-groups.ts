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
      "android-app-development",
      "ios-app-development",
      "app-store-deployment",
      "app-maintenance",
    ],
  },
  {
    title: "Web & Commerce",
    description: "React, WordPress, Elementor, Shopify, Webflow, and migrations.",
    slugs: [
      "react-development",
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
    description: "PRD, UI/UX, AI, APIs, Firebase, Laravel, and QA automation.",
    slugs: [
      "product-discovery-prd",
      "ui-ux-design",
      "ai-integrations",
      "api-integration",
      "firebase-development",
      "laravel-backend",
      "qa-automation-testing",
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
