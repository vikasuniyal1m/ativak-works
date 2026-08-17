import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  className,
  image = "/images/hd-hero.webp",
  sideImage,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  className?: string;
  image?: string;
  sideImage?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-[var(--border)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          quality={70}
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,color-mix(in_srgb,var(--background)_92%,transparent)_0%,color-mix(in_srgb,var(--background)_75%,transparent)_55%,color-mix(in_srgb,var(--background)_55%,transparent)_100%)]" />
      </div>

      <Container
        className={cn(
          "relative py-10 sm:py-12 lg:py-14",
          sideImage && "grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]",
        )}
      >
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]"
          >
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                {index > 0 ? <span className="text-[var(--border)]">/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition hover:text-[var(--accent)]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[var(--foreground)]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="reveal-up">
            {eyebrow ? (
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              <span className="text-gradient">{title}</span>
            </h1>
            {description ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
        </div>

        {sideImage ? (
          <div className="reveal-up relative hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)] sm:block">
            <div className="relative aspect-[16/11]">
              <Image
                src={sideImage}
                alt=""
                fill
                quality={75}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
