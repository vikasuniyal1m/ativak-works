import { whyUs } from "@/data/why-us";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <Section atmosphere="glow" className="bg-[color-mix(in_srgb,var(--surface)_88%,transparent)]">
      <SectionHeading
        eyebrow="Why choose us"
        title="Built for clarity, quality, and momentum"
        description="A practical partner for founders and teams who care about architecture, UI quality, and measurable growth."
        align="center"
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.03}>
            <div className="group h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))] hover:shadow-[var(--shadow-md)]">
              <div className="mb-3 h-1.5 w-10 rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] transition group-hover:w-16" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
