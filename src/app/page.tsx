import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { StatsBand } from "@/components/sections/StatsBand";
import { TrustRow } from "@/components/sections/TrustRow";
import { Welcome } from "@/components/sections/Welcome";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Specialties } from "@/components/sections/Specialties";
import { WhyUs } from "@/components/sections/WhyUs";
import { TeamSection } from "@/components/sections/TeamSection";
import { TechStack } from "@/components/sections/TechStack";
import { Process } from "@/components/sections/Process";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Results } from "@/components/sections/Results";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FinalCta } from "@/components/sections/FinalCta";

const ClientMarquee = dynamic(
  () => import("@/components/sections/ClientMarquee").then((m) => m.ClientMarquee),
  { loading: () => null },
);
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { loading: () => null },
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <TrustRow />
      <Welcome />
      <ServicesGrid limit={6} />
      <Specialties />
      <WhyUs />
      <TeamSection compact />
      <TechStack />
      <Process />
      <PortfolioPreview limit={3} />
      <ClientMarquee />
      <Results />
      <Testimonials />
      <BlogPreview />
      <FaqSection />
      <ContactSection />
      <FinalCta />
    </>
  );
}
