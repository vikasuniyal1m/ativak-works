import { engagementSteps } from "@/data/trust";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Engagement() {
  return (
    <Section atmosphere="mesh">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="How engagement works"
          title="Simple path from first call to launch"
          description="No public packages — just a clear process and a custom quotation for your scope."
        />
        <Button href="/contact" variant="secondary">
          {siteConfig.ctaQuote}
        </Button>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {engagementSteps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.04}>
            <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-sm)]">
              <p className="font-[family-name:var(--font-display)] text-base font-semibold">
                {step.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
