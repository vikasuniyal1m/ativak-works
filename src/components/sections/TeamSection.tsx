import Image from "next/image";
import { teamMembers } from "@/data/team";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function TeamSection({
  compact = false,
  showHeading = true,
}: {
  compact?: boolean;
  showHeading?: boolean;
}) {
  const members = compact ? teamMembers.slice(0, 3) : teamMembers;

  return (
    <Section atmosphere="mesh" id="our-team">
      {showHeading ? (
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our team"
            title="The people who build and grow your product"
            description="Full-stack, Flutter, UI/UX, QA automation, paid ads, and business development — one tight crew."
          />
          {compact ? (
            <Button href="/team" variant="secondary" className="shrink-0">
              View full team
            </Button>
          ) : null}
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {members.map((member, index) => (
          <Reveal key={member.name} delay={index * 0.04}>
            <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--accent-soft)] max-sm:aspect-[5/4] sm:aspect-[4/5]">
                <Image
                  src={member.photo}
                  alt={`${member.name} portrait (placeholder)`}
                  fill
                  quality={90}
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" />
                <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)]/90 text-[11px] font-bold text-[var(--accent)] shadow-sm sm:left-4 sm:top-4 sm:h-11 sm:w-11 sm:text-xs">
                  {member.initials}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold sm:text-xl md:text-2xl">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{member.focus}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
