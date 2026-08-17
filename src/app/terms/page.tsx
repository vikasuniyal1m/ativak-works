import { siteConfig } from "@/data/site";
import { pageImages } from "@/data/page-images";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata = createMetadata({
  title: "Terms",
  description: `Terms of use for ${siteConfig.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description={`Rules for using the ${siteConfig.name} website and requesting services.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Terms" },
        ]}
        image={pageImages.terms}
        sideImage="/images/hd-hero.webp"
      />
      <Section>
        <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          <p>
            By using the {siteConfig.name} website, you agree to these terms. If you do not
            agree, please do not use the site.
          </p>
          <p>
            Website content is provided for general information about our services. Project
            scope, timelines, and pricing are confirmed only through a written quotation or
            agreement.
          </p>
          <p>
            All trademarks, logos, and brand names on this site belong to their respective
            owners. Portfolio items marked as placeholders will be replaced with authorized
            case studies.
          </p>
          <p>
            We aim for accuracy but do not guarantee uninterrupted availability of this
            website. To the fullest extent permitted by law, {siteConfig.name} is not liable
            for indirect damages arising from use of this site.
          </p>
          <p>
            Questions about these terms:{" "}
            <a className="text-[var(--accent)]" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
