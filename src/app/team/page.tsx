import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = createMetadata({
  title: "Our Team",
  description:
    "Meet the Ativak Works team — full-stack, Flutter, UI/UX, QA automation, paid ads, and business development.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind the product"
        description="A small, senior crew across apps, websites, QA, ads, and pipeline — so you work with makers, not a revolving door of vendors."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Team" },
        ]}
        image="/images/hd-community.webp"
        sideImage="/images/hd-workspace.webp"
      />
      <TeamSection showHeading={false} />
      <ContactSection />
      <FinalCta />
    </>
  );
}
