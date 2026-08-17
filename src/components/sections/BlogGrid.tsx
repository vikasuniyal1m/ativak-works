import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blogs";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

export function BlogGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {blogPosts.map((post, index) => (
        <Reveal key={post.slug} delay={index * 0.04}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                quality={90}
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute left-4 top-4">
                <Badge>{post.category}</Badge>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
                <span>{post.date}</span>
                <span>·</span>
                <span>Posted by {post.author}</span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold leading-snug">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                {post.excerpt}
              </p>
              <p className="mt-5 text-sm font-semibold text-[var(--accent)]">Read article →</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
