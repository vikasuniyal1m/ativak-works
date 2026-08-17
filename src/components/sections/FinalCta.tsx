import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <Section atmosphere="grid">
      <Reveal>
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[linear-gradient(135deg,var(--ink)_0%,var(--ink-2)_45%,color-mix(in_srgb,var(--accent)_55%,var(--ink))_130%)] px-6 py-10 text-center text-white shadow-[var(--shadow-lg)] sm:px-10">
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-[var(--accent)]/35 blur-3xl" />
          <div className="pointer-events-none absolute -right-8 bottom-0 h-44 w-44 rounded-full bg-[var(--accent-2)]/25 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
          <h2 className="relative font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
            {siteConfig.finalCtaLine}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            Share your idea, timeline, and goals. We&apos;ll respond with a clear next step —
            no public pricing games, just a tailored quote.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Button href="/contact" size="lg">
              {siteConfig.ctaPrimary}
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
