import Image from "next/image";
import { teamMembers } from "@/data/team";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function TeamSection() {
  return (
    <Section atmosphere="mesh" id="our-team">
      <SectionHeading
        eyebrow="Our team"
        title="The people behind the product"
        description="Placeholder team profiles for now — swap names and photos in data/team.ts when you’re ready."
        align="center"
      />

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member, index) => (
          <Reveal key={member.name} delay={index * 0.05}>
            <article className="group overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  quality={95}
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{member.role}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{member.focus}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
