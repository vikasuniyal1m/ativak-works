"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { heroSlides } from "@/data/hero-slides";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 5600);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section className="relative border-b border-[var(--border)]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/hd-hero.webp"
          alt=""
          fill
          priority
          quality={95}
          className="object-cover object-center opacity-55"
          sizes="100vw"
        />
        {/* Soft wash only on left for text readability — image stays sharp on right */}
        <div className="absolute inset-0 bg-[linear-gradient(105deg,var(--background)_0%,color-mix(in_srgb,var(--background)_88%,transparent)_42%,transparent_72%)]" />
      </div>

      <Container className="relative grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-16">
        <div className="min-w-0">
          <Badge className="whitespace-normal leading-snug">
            Flutter · React · Shopify · WordPress · AI
          </Badge>

          <div className="relative mt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {slide.eyebrow}
                </p>
                <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                  <span className="text-gradient">{siteConfig.name}</span>
                </h1>
                <p className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-xl font-medium text-[var(--accent)] sm:text-2xl">
                  {slide.title}
                </p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={slide.ctaHref} size="lg">
              {slide.ctaLabel}
            </Button>
            <Button href="/portfolio" variant="secondary" size="lg">
              {siteConfig.ctaSecondary}
            </Button>
          </div>

          <div className="relative z-10 mt-3 flex gap-2">
            {heroSlides.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-[var(--accent)]" : "w-2 bg-[var(--border)]"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto hidden w-full max-w-[220px] sm:block lg:max-w-[280px] lg:justify-self-end">
          <div className="relative overflow-hidden rounded-[1.75rem] border-[5px] border-[var(--ink)] bg-[var(--ink)] shadow-[var(--shadow-lg)]">
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/hd-phone.webp"
                alt="Product preview"
                fill
                priority
                quality={75}
                className="object-cover object-top"
                sizes="280px"
              />
            </div>
          </div>
          <p className="mt-3 text-center text-xs font-medium text-[var(--muted)]">
            Product preview
          </p>
        </div>
      </Container>
    </section>
  );
}
