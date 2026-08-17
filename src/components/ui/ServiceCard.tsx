import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { serviceCategoryImages, serviceSlugImages } from "@/data/page-images";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function ServiceCard({ service }: { service: Service }) {
  const image =
    serviceSlugImages[service.slug] ?? serviceCategoryImages[service.category] ?? "/images/hd-phone.webp";

  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <Link href={`/services/${service.slug}`} className="flex h-full flex-col">
        <div className="relative h-36 overflow-hidden">
          <Image
            src={image}
            alt={service.title}
            fill
            quality={90}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
              {service.title}
            </h3>
            {service.featured ? <Badge>Hero</Badge> : null}
          </div>
          <p className="flex-1 text-sm leading-relaxed text-[var(--muted)]">
            {service.shortDescription}
          </p>
          <span className="mt-5 inline-flex text-sm font-semibold text-[var(--accent)] transition-transform group-hover:translate-x-0.5">
            Learn more →
          </span>
        </div>
      </Link>
    </Card>
  );
}

