import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Welcome() {
  return (
    <Section className="bg-[var(--surface)]">
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Welcome to {siteConfig.name}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
            A product & growth partner for apps, Shopify, WordPress & AI
          </h2>
          <div className="mt-5 space-y-3 text-base leading-relaxed text-[var(--muted)]">
            <p>{siteConfig.about.paragraph1}</p>
            <p>{siteConfig.about.paragraph2}</p>
            <p>{siteConfig.about.paragraph3}</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/about" size="lg">
              Learn more about us
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              {siteConfig.ctaPrimary}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
            <div className="relative aspect-[16/11]">
              <Image
                src="/images/hd-workspace.webp"
                alt="Ativak Works workspace"
                fill
                quality={95}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              {[
                { title: "Mission", body: siteConfig.mission },
                { title: "Vision", body: siteConfig.vision },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] p-4"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                    {card.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Prefer a quick chat?{" "}
            <Link href={siteConfig.whatsappHref} className="font-semibold text-[var(--accent)]">
              Message us on WhatsApp →
            </Link>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
