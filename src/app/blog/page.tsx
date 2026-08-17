import { createMetadata } from "@/lib/seo";
import { pageImages } from "@/data/page-images";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFeature } from "@/components/ui/ImageFeature";
import { Section } from "@/components/ui/Section";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = createMetadata({
  title: "Our Blogs",
  description:
    "Insights on Flutter, React, Shopify, Webflow, migrations, AI integrations, PRD/process, ads, and SEO.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Our blogs"
        title="Latest insights & guides"
        description="Practical articles for founders and product teams — apps, web platforms, AI, process, and growth."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Blogs" },
        ]}
        image={pageImages.blog}
        sideImage={pageImages.blogBanner}
      />

      <ImageFeature
        eyebrow="Learning hub"
        title="Notes from real product work"
        description="Short, practical writing on shipping products across mobile and web — full long-form articles expand next."
        image="/images/hd-workspace.webp"
        points={[
          "Flutter, React, Shopify & Webflow",
          "Migrations, AI & PRD process",
          "Ads and SEO foundations",
        ]}
      />

      <Section>
        <BlogGrid />
      </Section>
      <FinalCta />
    </>
  );
}
