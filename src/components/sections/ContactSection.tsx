import { siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadForm } from "@/components/forms/LeadForm";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Request a quote"
            description="Tell us what you're building. Foreign and remote clients welcome — custom quotations only."
          />
          <div className="mt-8 space-y-4 text-sm text-[var(--muted)]">
            <p>
              <span className="font-semibold text-[var(--foreground)]">Email:</span>{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-[var(--accent)]">
                {siteConfig.email}
              </a>
            </p>
            <p>
              <span className="font-semibold text-[var(--foreground)]">Phone / WhatsApp:</span>{" "}
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </p>
            <p>
              <span className="font-semibold text-[var(--foreground)]">Location:</span>{" "}
              {siteConfig.locationLabel}
            </p>
            <p>
              <span className="font-semibold text-[var(--foreground)]">Head Office:</span>{" "}
              {siteConfig.headOffice}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <LeadForm />
        </Reveal>
      </div>
    </Section>
  );
}
