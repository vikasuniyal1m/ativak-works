"use client";

import { useMemo, useState } from "react";
import { getProjectKind, kindLabel, projects, type ProjectKind } from "@/data/portfolio";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const filters = ["All", "Apps", "Websites", "Testing"] as const;

export function PortfolioGallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    const map: Record<"Apps" | "Websites" | "Testing", ProjectKind> = {
      Apps: "app",
      Websites: "website",
      Testing: "testing",
    };
    const kind = map[active];
    return projects.filter((project) => getProjectKind(project) === kind);
  }, [active]);

  const groups = useMemo(() => {
    const order: ProjectKind[] = ["app", "website", "testing"];
    return order
      .map((kind) => ({
        kind,
        items: filtered.filter((project) => getProjectKind(project) === kind),
      }))
      .filter((group) => group.items.length > 0);
  }, [filtered]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition",
              active === filter
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <div key={group.kind} className="mt-10 first:mt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {kindLabel[group.kind]}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold">
                {group.kind === "app"
                  ? "Mobile applications"
                  : group.kind === "website"
                    ? "Websites"
                    : "QA & testing"}
              </h2>
            </div>
            <p className="text-sm text-[var(--muted)]">{group.items.length} projects</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {group.items.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.04}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
