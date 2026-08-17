import { siteConfig } from "@/data/site";
import { pageImages } from "@/data/page-images";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${siteConfig.name} collects and uses information when you contact us.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        image={pageImages.privacy}
        sideImage="/images/hd-workspace.webp"
      />
      <Section>
        <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          <p>
            {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This page explains
            what information we collect when you contact us and how we use it.
          </p>
          <p>
            When you submit a quote request, we may collect your name, company, email, phone,
            country, budget range, project type, and message content.
          </p>
          <p>
            We use this information only to respond to inquiries, prepare quotations, and
            communicate about potential or active projects. We do not sell your personal data.
          </p>
          <p>
            Contact details you provide may be stored in our email inbox or project tools used
            to deliver services. You can request correction or deletion by emailing{" "}
            <a className="text-[var(--accent)]" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            .
          </p>
          <p>
            This policy may be updated as the business evolves. The latest version will always
            be published on this page.
          </p>
        </div>
      </Section>
    </>
  );
}
