/**
 * SITE CONFIG — single source of truth for brand wording & contact.
 * Rename company / phone / email here → updates across the whole site.
 */
export const siteConfig = {
  name: "Ativak Works",
  shortName: "Ativak",
  tagline: "Building Digital Products That Scale.",
  description:
    "We build Flutter & React apps, WordPress/Elementor, Shopify, Webflow, AI integrations, and growth marketing — from PRD to App Store & Play Store.",
  seoTitle:
    "Flutter, React, Shopify & WordPress Agency | Ativak Works",
  logo: "/images/ativakworks.png",
  url: "https://yourdomain.com",
  email: "hello@yourdomain.com",
  phone: "+91 XXXXXXXXXX",
  phoneHref: "tel:+91XXXXXXXXXX",
  whatsapp: "+91XXXXXXXXXX",
  whatsappHref: "https://wa.me/91XXXXXXXXXX",
  locationLabel: "Remote Worldwide",
  headOffice: "[City, Country]",
  ctaPrimary: "Book Free Consultation",
  ctaSecondary: "View Work",
  ctaQuote: "Request a Quote",
  finalCtaLine: "Let's Build Something Amazing Together.",
  heroSupport:
    "We engineer Flutter apps, React/Next.js, WordPress/Elementor, Shopify, Webflow, and AI features — then fuel them with Google Ads, Meta Ads, and SEO. From PRD to App Store & Play Store, one clear partner worldwide.",
  about: {
    paragraph1:
      "Ativak Works is a digital product and growth agency helping startups, businesses, and enterprises build scalable mobile apps, modern websites, and result-driven digital marketing campaigns.",
    paragraph2:
      "We combine engineering excellence with growth-focused marketing to help businesses launch faster and scale smarter.",
    paragraph3:
      "Whether you need Flutter or React, Shopify or WordPress/Webflow, AI integrations, store publishing, migrations, or paid acquisition — we keep product and growth in one clear partnership.",
    paragraph4:
      "Our remote-first workflow is built for international clients: structured discovery and PRD, transparent milestones, weekly demos, and documentation you can hand to any future team.",
  },
  mission:
    "Help founders and operators ship reliable digital products faster — then connect those products to measurable demand through ads, SEO, and continuous optimization.",
  vision:
    "Become the go-to product partner for global startups and SMBs who want clean engineering across mobile and web — plus growth systems — under one roof.",
  culture:
    "We value clear communication, clean architecture, honest scope, and shipping over slide decks. Every engagement should leave you with code, clarity, and momentum.",
  social: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
  },
} as const;

export type SiteConfig = typeof siteConfig;
