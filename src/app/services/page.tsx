import { createMetadata } from "@/lib/seo";
import { pageImages } from "@/data/page-images";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFeature } from "@/components/ui/ImageFeature";
import { ImageStrip } from "@/components/ui/ImageStrip";
import { ServiceCategories } from "@/components/sections/ServiceCategories";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Specialties } from "@/components/sections/Specialties";
import { Process } from "@/components/sections/Process";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = createMetadata({
  title: "Our Services",
  description:
    "Flutter, React, WordPress, Elementor, Shopify, Webflow, migrations, AI integrations, mobile stores, PRD, ads, and SEO.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Build the product. Grow the demand."
        description="Flutter, React, WordPress, Elementor, Shopify, Webflow, migrations, AI, mobile stores, PRD, backends, and growth — each with clear deliverables."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services" },
        ]}
        image={pageImages.servicesBanner}
        sideImage={pageImages.services}
      />

      <ImageStrip
        images={[
          { src: "/images/hd-phone.webp", label: "Flutter & Mobile" },
          { src: "/images/hd-workspace.webp", label: "WP · Shopify · Webflow" },
          { src: "/images/hd-ecommerce.webp", label: "E-commerce & AI" },
          { src: "/images/hd-retail.webp", label: "Migrate & Grow" },
        ]}
      />

      <ServiceCategories />

      <ImageFeature
        eyebrow="Why clients choose us"
        title="One partner for build + growth"
        description="Ship on Flutter, React, or WordPress — then connect demand with ads and SEO, plus App Store / Play Store deployment when you need it."
        image={pageImages.servicesBanner}
        points={[
          "Mobile + web stacks under one roof",
          "PRD-first scoping before heavy build",
          "App Store & Play Store publishing support",
          "Clear milestones and custom quotations",
        ]}
        ctaLabel="Request a Quote"
        ctaHref="/contact"
      />

      <ServicesGrid />
      <Specialties />
      <Process />
      <FaqSection />
      <ContactSection />
      <FinalCta />
    </>
  );
}
