import { createMetadata } from "@/lib/seo";
import { pageImages } from "@/data/page-images";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFeature } from "@/components/ui/ImageFeature";
import { ImageStrip } from "@/components/ui/ImageStrip";
import { Section } from "@/components/ui/Section";
import { PortfolioGallery } from "@/components/sections/PortfolioGallery";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { FinalCta } from "@/components/sections/FinalCta";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = createMetadata({
  title: "Portfolio",
  description:
    "Selected work across Flutter apps, Shopify, Webflow, React/Next.js, and WordPress — healthcare, community, commerce, and marketing sites.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Check out our portfolio"
        description="Selected product work across mobile apps, commerce, and marketing websites. Sample case studies shown — swap in your live screenshots anytime."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
        image={pageImages.portfolioBanner}
        sideImage={pageImages.portfolio}
      />

      <ImageStrip
        images={[
          { src: "/images/hd-healthcare.webp", label: "Flutter apps" },
          { src: "/images/hd-ecommerce.webp", label: "Shopify" },
          { src: "/images/hd-workspace.webp", label: "Webflow · React" },
          { src: "/images/hd-retail.webp", label: "WordPress" },
        ]}
      />

      <ClientMarquee />

      <Section>
        <PortfolioGallery />
      </Section>

      <ImageFeature
        reverse
        eyebrow="Case studies"
        title="Every project tells a build story"
        description="Open any card for challenge, solution, stack, and outcomes. Swap in authorized client screenshots when ready."
        image="/images/hd-ecommerce.webp"
        points={[
          "Mobile, commerce, and web platforms",
          "Problem → solution narrative",
          "Stack and role clarity",
        ]}
        ctaLabel="Start a project"
        ctaHref="/contact"
      />

      <ContactSection />
      <FinalCta />
    </>
  );
}
