import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { getProjectKind, kindLabel } from "@/data/portfolio";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

const kindClass: Record<string, string> = {
  app: "bg-sky-600 text-white",
  website: "bg-emerald-600 text-white",
  testing: "bg-amber-500 text-black",
};

export function ProjectCard({ project }: { project: Project }) {
  const kind = getProjectKind(project);

  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <Link href={`/portfolio/${project.slug}`} className="flex h-full flex-col">
        <div className="relative h-52 overflow-hidden sm:h-56">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            quality={92}
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute left-3 top-3 z-10">
            <span
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide shadow-sm",
                kindClass[kind],
              )}
            >
              {kindLabel[kind]}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {project.category}
            </p>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
              {project.title}
            </h3>
            {project.status === "live" ? (
              <Badge className="shrink-0">Live</Badge>
            ) : (
              <Badge className="shrink-0">Sample</Badge>
            )}
          </div>
          <p className="flex-1 text-sm leading-relaxed text-[var(--muted)]">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted)]"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold text-[var(--accent)] transition group-hover:translate-x-0.5">
            View case study →
          </p>
        </div>
      </Link>
    </Card>
  );
}
