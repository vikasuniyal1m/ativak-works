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
    "Live websites we've built — travel, education, wellness, commerce, AI products, and more. Open any project to visit the real site.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Check out our portfolio"
        description="Mobile apps, live websites, and QA/testing — each card is labelled so you can see what kind of work it is."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
        image={pageImages.portfolioBanner}
        sideImage={pageImages.portfolio}
      />

      <ImageStrip
        images={[
          { src: "/images/portfolio/mugafi.jpg", label: "Mugafi" },
          { src: "/images/portfolio/slideit.jpg", label: "Slideit" },
          { src: "/images/portfolio/crossbridge.jpg", label: "Crossbridge" },
          { src: "/images/portfolio/tophills-travels.jpg", label: "Tophills Travels" },
        ]}
      />

      <ClientMarquee />

      <Section>
        <PortfolioGallery />
      </Section>

      <ImageFeature
        reverse
        eyebrow="Case studies"
        title="Apps, websites, and QA in one place"
        description="Open any card for challenge, solution, stack, and a direct link to the live site."
        image="/images/portfolio/ontario-glass.jpg"
        points={[
          "Mobile apps on Play Store",
          "Live client websites",
          "QA, TDD, and release testing",
        ]}
        ctaLabel="Start a project"
        ctaHref="/contact"
      />

      <ContactSection />
      <FinalCta />
    </>
  );
}
