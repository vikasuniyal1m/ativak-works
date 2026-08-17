import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function ImageStrip({
  images,
}: {
  images: Array<{ src: string; label: string }>;
}) {
  return (
    <Section className="!py-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((item, index) => (
          <Reveal key={item.src} delay={index * 0.04}>
            <div className="group overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-sm)]">
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  quality={92}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <p className="px-4 py-3 text-sm font-semibold">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
