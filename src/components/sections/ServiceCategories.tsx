import Link from "next/link";
import { getGroupedServices } from "@/data/service-groups";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ServiceCategories() {
  const groups = getGroupedServices();

  return (
    <Section atmosphere="mesh">
      <SectionHeading
        eyebrow="Service pillars"
        title="Everything under one roof — organized for clarity"
        description="Mobile, web, product systems (including QA automation), and growth — each item opens a dedicated page with process, deliverables, and a quote form."
      />
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.05}>
            <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)]">
              <div className="mb-3 h-1.5 w-12 rounded-full bg-[var(--accent)]" />
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                {group.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {group.description}
              </p>
              <ul className="mt-5 flex-1 space-y-2">
                {group.items.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--accent)]"
                    >
                      ▸ {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
