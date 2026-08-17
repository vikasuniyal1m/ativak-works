import { createMetadata } from "@/lib/seo";
import { processPageImages } from "@/data/page-images";
import { sdlcStages, prdSections, deploymentChecklist } from "@/data/sdlc";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = createMetadata({
  title: "Process & SDLC",
  description:
    "Our software development life cycle for websites and apps — discovery, PRD, design, build, QA, App Store & Play Store deployment, and iteration.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process & SDLC"
        title="How we build websites and apps — end to end"
        description="A clear Software Development Life Cycle: discovery and PRD, design, development, QA, deployment to web / App Store / Play Store, then maintenance."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Process" },
        ]}
        image={processPageImages.banner}
        sideImage={processPageImages.side}
      />

      <Section>
        <SectionHeading
          eyebrow="SDLC stages"
          title="Eight stages from idea to ongoing growth"
          description="Same discipline for Flutter, React, Shopify, WordPress, Webflow, and mobile — scoped to your product."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {sdlcStages.map((stage, index) => (
            <Reveal key={stage.id} delay={index * 0.03}>
              <article className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]">
                <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--accent)]">
                  {stage.step}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {stage.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {stage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm text-[var(--foreground)]"
                    >
                      <span className="text-[var(--accent)]">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section atmosphere="mesh" className="bg-[var(--surface)]/80">
        <SectionHeading
          eyebrow="PRD"
          title="What’s inside a Product Requirements Document"
          description="Before heavy coding, we align on scope so quotes and timelines stay honest."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prdSections.map((section, index) => (
            <Reveal key={section.title} delay={index * 0.04}>
              <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {section.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm text-[var(--muted)]">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/services/product-discovery-prd" size="lg">
            Product Discovery & PRD service
          </Button>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Deployment"
          title="Website, Play Store & App Store"
          description="Launch isn’t an afterthought — we plan publishing with the build."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deploymentChecklist.map((block, index) => (
            <Reveal key={block.platform} delay={index * 0.05}>
              <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {block.platform}
                </h3>
                <ul className="mt-4 space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm text-[var(--muted)]"
                    >
                      <span className="text-[var(--accent)]">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/services/app-store-deployment" size="lg">
            App Store & Play Store help
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            {siteConfig.ctaPrimary}
          </Button>
        </div>
      </Section>

      <ContactSection />
      <FinalCta />
    </>
  );
}
