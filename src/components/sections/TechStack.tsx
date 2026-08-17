import { techStack } from "@/data/tech-stack";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function TechStack() {
  return (
    <Section atmosphere="glow">
      <SectionHeading
        eyebrow="Tech stack"
        title="Tools we use to ship dependable products"
        description="Modern, proven technologies — chosen for speed of delivery and long-term maintainability."
      />
      <Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] shadow-[var(--shadow-sm)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
