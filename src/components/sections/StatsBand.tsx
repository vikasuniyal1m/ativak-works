import { stats } from "@/data/stats";
import { Section } from "@/components/ui/Section";
import { StatCard } from "@/components/ui/StatCard";
import { Reveal } from "@/components/ui/Reveal";

export function StatsBand() {
  return (
    <Section className="!py-7 sm:!py-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.05}>
            <StatCard value={stat.value} label={stat.label} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
