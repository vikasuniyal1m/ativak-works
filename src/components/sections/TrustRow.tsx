import { trustItems } from "@/data/trust";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function TrustRow() {
  return (
    <Section className="!py-8" atmosphere="grid">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Capabilities you can trust
        </p>
      </Reveal>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
        {trustItems.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.03}>
            <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-4 text-center shadow-[var(--shadow-sm)] transition hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_40%,var(--border))]">
              <p className="font-[family-name:var(--font-display)] text-sm font-semibold">
                {item.title}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">{item.subtitle}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
