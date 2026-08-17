import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";

export function FaqSection() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions teams ask before kicking off"
            description="Straight answers about scope, remote collaboration, ownership, and how product + growth work together."
          />
        </Reveal>
        <Reveal delay={0.06}>
          <FaqAccordion />
        </Reveal>
      </div>
    </Section>
  );
}
