import { outcomeHighlights, results } from "@/data/results";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Results() {
  return (
    <Section className="bg-[var(--surface)]">
      <SectionHeading
        eyebrow="Outcomes"
        title="What working with us is designed to unlock"
        description="Clarity, maintainability, measurable growth, and one accountable partner — the outcomes every engagement is designed for."
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {results.map((item, index) => (
          <Reveal key={item.value} delay={index * 0.04}>
            <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-5">
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--accent)]">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {outcomeHighlights.map((item, index) => (
          <Reveal key={item.title} delay={0.08 + index * 0.04}>
            <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-6">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
