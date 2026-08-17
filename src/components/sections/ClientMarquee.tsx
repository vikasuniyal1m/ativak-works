"use client";

import { clientLogos } from "@/data/clients";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ClientMarquee() {
  const loop = [...clientLogos, ...clientLogos];

  return (
    <Section className="!py-7 overflow-hidden bg-[var(--surface)]">
      <SectionHeading
        eyebrow="Trusted by teams"
        title="Brands & products we've collaborated with"
        description="A growing set of teams across startups and SMBs — logos update as partnerships go public."
        align="center"
        className="mb-5"
      />
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--surface)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--surface)] to-transparent" />
        <div className="flex w-max animate-marquee gap-4">
          {loop.map((name, index) => (
            <div
              key={`${name}-${index}`}
              className="flex h-16 w-44 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-4 text-sm font-semibold tracking-wide text-[var(--muted)]"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
