import { projects } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function PortfolioPreview({ limit }: { limit?: number }) {
  const list = typeof limit === "number" ? projects.slice(0, limit) : projects;

  return (
    <Section>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected product work"
          description="Flutter apps, Shopify stores, Webflow/React sites, and WordPress builds — browse case studies for approach and outcomes."
        />
        {limit ? (
          <Button href="/portfolio" variant="secondary">
            View portfolio
          </Button>
        ) : null}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {list.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.04}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
