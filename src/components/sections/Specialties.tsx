import { specialties } from "@/data/specialties";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Specialties() {
  return (
    <Section className="bg-[linear-gradient(160deg,var(--ink)_0%,var(--ink-2)_50%,var(--ink-3)_100%)] text-white">
      <SectionHeading
        eyebrow="Our specialty"
        title="Capabilities that make delivery feel complete"
        description="Not a random freelance checklist — a connected stack from interface to acquisition."
        className="[&_h2]:!text-white [&_p]:!text-white/70 [&_p:first-child]:!text-[var(--accent-soft)]"
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {specialties.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.03}>
            <div className="h-full rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-soft)]">
                0{index + 1}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
