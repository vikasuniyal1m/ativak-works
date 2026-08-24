import Image from "next/image";
import { getProjectKind, kindLabel, type Project } from "@/data/portfolio";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export function CaseStudyTemplate({ project }: { project: Project }) {
  return (
    <>
      <PageHero
        eyebrow={kindLabel[getProjectKind(project)]}
        title={project.title}
        description={project.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={95}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="space-y-5">
              <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Client
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold">
                  {project.client}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{project.category}</p>
              </div>
              <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Role
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">{project.role}</p>
              </div>
              <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Timeline
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">{project.timeline}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.playStoreUrl || project.liveUrl.includes("play.google") ? (
                  <Button
                    href={project.playStoreUrl || project.liveUrl}
                    size="lg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Play Store
                  </Button>
                ) : null}
                {project.appStoreUrl ? (
                  <Button
                    href={project.appStoreUrl}
                    size="lg"
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    App Store
                  </Button>
                ) : null}
                {project.liveUrl &&
                !project.liveUrl.includes("play.google") &&
                !project.liveUrl.includes("apps.apple") ? (
                  <Button href={project.liveUrl} size="lg" target="_blank" rel="noopener noreferrer">
                    {getProjectKind(project) === "app" ? "Open application" : "Visit live site"}
                  </Button>
                ) : null}
                <Button href="/contact" size="lg" variant="secondary">
                  {siteConfig.ctaPrimary}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section atmosphere="mesh" className="bg-[var(--surface)]/60">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {project.challenge}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {project.solution}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-5 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
              Outcomes
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {project.results.map((item) => (
                <li
                  key={item}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)]"
                >
                  ▸ {item}
                </li>
              ))}
            </ul>
            {project.status === "placeholder" ? (
              <p className="mt-4 text-xs text-[var(--muted)]">
                Sample case study visuals — replace with client screenshots and metrics when
                authorized.
              </p>
            ) : null}
          </div>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
