import { industries } from "@/data/industries";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Industries() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Industries"
        title="Where our product work shows up"
        description="Healthcare, community, auctions, retail, startups, and service businesses — different domains, same bar for quality."
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.04}>
            <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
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
