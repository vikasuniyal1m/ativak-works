import Link from "next/link";
import { getHomeServices, services } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ServicesGrid({ limit }: { limit?: number }) {
  const list =
    typeof limit === "number" ? getHomeServices(limit) : services;

  return (
    <Section atmosphere="grid">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Product engineering with growth built in"
          description="Flutter, React, Shopify, WordPress, Webflow, AI, and mobile — plus ads and SEO so shipping and scaling stay in one partnership."
        />
        {limit ? (
          <Button href="/services" variant="secondary">
            All services
          </Button>
        ) : null}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((service, index) => (
          <Reveal key={service.slug} delay={index * 0.04}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>

      {!limit ? (
        <p className="mt-8 text-sm text-[var(--muted)]">
          Looking for something custom?{" "}
          <Link href="/contact" className="font-semibold text-[var(--accent)]">
            Tell us about your product →
          </Link>
        </p>
      ) : null}
    </Section>
  );
}
