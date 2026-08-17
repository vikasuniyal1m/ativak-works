import { processSteps } from "@/data/process";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Process() {
  return (
    <Section atmosphere="mesh">
      <SectionHeading
        eyebrow="Process"
        title="From idea to launch — then growth"
        description="Discovery & PRD, design, build, QA, then web / App Store / Play Store deployment."
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {processSteps.map((step, index) => (
          <Reveal key={step.step} delay={index * 0.05}>
            <div className="relative h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-md)]">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-[var(--radius-lg)] bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] opacity-80" />
              <p className="mt-1 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--accent)]">
                {step.step}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-6">
        <Button href="/process" variant="secondary">
          View full SDLC & PRD process
        </Button>
      </div>
    </Section>
  );
}
