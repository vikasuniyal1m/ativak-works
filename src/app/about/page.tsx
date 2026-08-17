import Image from "next/image";
import { siteConfig } from "@/data/site";
import { stats } from "@/data/stats";
import { createMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { TeamSection } from "@/components/sections/TeamSection";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { ClientMarquee } from "@/components/sections/ClientMarquee";

export const metadata = createMetadata({
  title: "About Us",
  description: siteConfig.about.paragraph1,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={`${siteConfig.name} — product & growth partner`}
        description="Built to deliver accurate, efficient, and lasting digital products — apps, commerce, and websites — with transparent collaboration from kickoff to launch."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About us" },
        ]}
      />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
              A true product partner for ambitious teams
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              <p>{siteConfig.about.paragraph1}</p>
              <p>{siteConfig.about.paragraph2}</p>
              <p>{siteConfig.about.paragraph3}</p>
              <p>{siteConfig.about.paragraph4}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                {siteConfig.ctaPrimary}
              </Button>
              <Button href="#our-team" variant="secondary" size="lg">
                Meet the team
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
              <div className="relative aspect-[16/11]">
                <Image
                  src="/images/hd-workspace.webp"
                  alt={`${siteConfig.name} workspace`}
                  fill
                  quality={95}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section atmosphere="glow" className="bg-[var(--surface)]/80">
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            {
              title: "Our Mission",
              body: siteConfig.mission,
              image: "/images/hd-phone.webp",
            },
            {
              title: "Our Vision",
              body: siteConfig.vision,
              image: "/images/hd-ecommerce.webp",
            },
            {
              title: "Our Culture",
              body: siteConfig.culture,
              image: "/images/hd-community.webp",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
                <div className="relative h-44">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    quality={92}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </Section>

      <TeamSection />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
              <Image
                src="/images/hd-hero.webp"
                alt="How we work"
                fill
                quality={95}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <SectionHeading
              eyebrow="How we work"
              title="Remote-first, clarity-obsessed"
              description="Weekly demos, written updates, and milestone-based delivery — built for international collaboration."
            />
            <ul className="mt-5 space-y-3">
              {[
                "Discovery before heavy build",
                "Transparent scope & quotations",
                "Flutter, React, Shopify, WordPress & Webflow",
                "AI integrations & platform migrations",
                "Growth support when you’re ready to scale",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)]"
                >
                  <span className="text-[var(--accent)]">▸</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button href="/contact" size="lg">
                {siteConfig.ctaPrimary}
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <ClientMarquee />
      <WhyUs />
      <Process />
      <Industries />
      <Testimonials />
      <FaqSection />
      <ContactSection />
      <FinalCta />
    </>
  );
}
