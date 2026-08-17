import Image from "next/image";
import type { Service } from "@/data/services";
import { getServiceDetails } from "@/data/service-details";
import { serviceCategoryImages, serviceSlugImages } from "@/data/page-images";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { LeadForm } from "@/components/forms/LeadForm";
import { Reveal } from "@/components/ui/Reveal";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export function ServicePageTemplate({ service }: { service: Service }) {
  const details = getServiceDetails(service.slug);
  const image =
    serviceSlugImages[service.slug] ?? serviceCategoryImages[service.category] ?? "/images/hd-phone.webp";

  return (
    <>
      <PageHero
        eyebrow={service.featured ? "Hero service" : "Service"}
        title={service.title}
        description={service.longDescription}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        image={image}
        sideImage={image}
      />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)]">
              <Image
                src={image}
                alt={service.title}
                fill
                quality={95}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            {service.featured ? <Badge>Hero service</Badge> : <Badge>Service</Badge>}
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold sm:text-3xl">
              What you get with {service.title}
            </h2>
            {details ? (
              <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                {details.extraParagraph}
              </p>
            ) : (
              <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                {service.shortDescription}
              </p>
            )}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                {siteConfig.ctaPrimary}
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                All services
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section atmosphere="mesh">
        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {service.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-[var(--muted)]">
                    <span className="text-[var(--accent)]">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          {details ? (
            <>
              <Reveal delay={0.05}>
                <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                    Ideal for
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {details.idealFor.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-[var(--muted)]">
                        <span className="text-[var(--accent)]">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                    Deliverables
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {details.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-[var(--muted)]">
                        <span className="text-[var(--accent)]">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </>
          ) : null}
        </div>

        {details ? (
          <Reveal>
            <div className="mt-5 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
              <div className="relative h-40 sm:h-48">
                <Image
                  src={image}
                  alt=""
                  fill
                  quality={90}
                  className="object-cover opacity-90"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--ink)]/80 to-transparent" />
                <p className="absolute bottom-4 left-5 font-[family-name:var(--font-display)] text-xl font-semibold text-white sm:text-2xl">
                  How we deliver this service
                </p>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
                {details.process.map((step, index) => (
                  <div
                    key={step}
                    className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      Step {index + 1}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[var(--foreground)]">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] lg:mb-0">
              <Image
                src="/images/hd-workspace.webp"
                alt="Discuss your project"
                fill
                quality={92}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold">
              Request a quote for {service.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
              Tell us about timeline, must-have features, and budget range. We respond with next
              steps and a tailored quotation for remote / international clients.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <LeadForm />
          </Reveal>
        </div>
      </Section>

      <FaqSection />
      <FinalCta />
    </>
  );
}
