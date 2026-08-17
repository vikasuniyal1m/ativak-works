import Image from "next/image";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { stats } from "@/data/stats";
import { pageImages } from "@/data/page-images";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { StatCard } from "@/components/ui/StatCard";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCards } from "@/components/sections/ContactCards";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = createMetadata({
  title: "Contact Us",
  description: `Book a free consultation with ${siteConfig.name}. Custom quotes for Flutter, React, Shopify, WordPress, Webflow, AI, and growth marketing.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your idea"
        description="Connect with our team for apps, websites, commerce platforms, AI features, ads, and SEO. Remote worldwide — custom quotations only."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact us" },
        ]}
        image={pageImages.contact}
        sideImage={pageImages.contactSide}
      />

      <Section className="!py-8">
        <div className="grid items-stretch gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
              <div className="relative aspect-[4/5] sm:aspect-[16/12] lg:aspect-auto lg:h-full lg:min-h-[360px]">
                <Image
                  src="/images/hd-workspace.webp"
                  alt="Let's discuss your project"
                  fill
                  quality={95}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <ContactCards />
          </Reveal>
        </div>
      </Section>

      <Section className="!py-8 bg-[var(--surface)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { src: "/images/hd-phone.webp", label: "Apps & mobile" },
            { src: "/images/hd-ecommerce.webp", label: "Shopify & web" },
            { src: "/images/team-growth.webp", label: "AI & growth" },
          ].map((item) => (
            <div
              key={item.label}
              className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  quality={92}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="px-4 py-3 text-sm font-semibold">{item.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <ContactSection />
      <FinalCta />
    </>
  );
}
