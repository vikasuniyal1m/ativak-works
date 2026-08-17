import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  points?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  reverse?: boolean;
};

export function ImageFeature({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  points,
  ctaLabel,
  ctaHref,
  reverse = false,
}: Props) {
  return (
    <Section>
      <div
        className={`grid items-center gap-8 lg:grid-cols-2 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <Reveal>
          <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
            <Image
              src={image}
              alt={imageAlt || title}
              fill
              quality={95}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          {points?.length ? (
            <ul className="mt-5 space-y-3">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm"
                >
                  <span className="text-[var(--accent)]">▸</span>
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
          {ctaLabel && ctaHref ? (
            <div className="mt-6">
              <Button href={ctaHref} size="lg">
                {ctaLabel}
              </Button>
            </div>
          ) : null}
        </Reveal>
      </div>
    </Section>
  );
}
