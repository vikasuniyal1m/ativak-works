import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blogs";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <Section className="bg-[var(--surface)]">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Insights"
          title="Check out our latest thinking"
          description="Practical notes on Flutter, Shopify, Webflow, AI, PRD, ads, and SEO."
        />
        <Button href="/blog" variant="secondary">
          View all blogs
        </Button>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 0.05}>
            <article className="group overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-sm)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-md)]">
              <div className="relative h-40">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  quality={90}
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <Badge>{post.category}</Badge>
                  <span className="text-xs text-[var(--muted)]">{post.date}</span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                  {post.excerpt}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
