"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reduce]);

  const item = testimonials[index];

  return (
    <Section atmosphere="glow" className="bg-[var(--surface)]/70">
      <SectionHeading
        eyebrow="Reviews"
        title="What clients will say"
        description="What clients say about delivery, communication, and launch support."
        align="center"
      />
      <div className="mx-auto mt-6 max-w-3xl">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] px-6 py-8 text-center shadow-[var(--shadow-md)] sm:px-10">
          <p className="text-xl tracking-widest text-[var(--accent)]">
            {"★".repeat(item.rating)}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={item.quote}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <p className="mt-4 text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
                “{item.quote}”
              </p>
              <p className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold">
                {item.name}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">{item.role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show review ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-[var(--accent)]" : "w-2 bg-[var(--border)]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
