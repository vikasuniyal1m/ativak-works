import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/portfolio";
import { createMetadata } from "@/lib/seo";
import { CaseStudyTemplate } from "@/components/portfolio/CaseStudyTemplate";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: `${project.title} Case Study`,
    description: project.description,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <CaseStudyTemplate project={project} />;
}
