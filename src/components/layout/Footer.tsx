import Link from "next/link";
import { footerNav } from "@/data/navigation";
import { getHomeServices } from "@/data/services";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";

const socialLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "GitHub", href: siteConfig.social.github },
  { label: "Instagram", href: siteConfig.social.instagram },
];

export function Footer() {
  const year = new Date().getFullYear();
  const featuredServices = getHomeServices(6);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,var(--ink),var(--ink-2))] text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
      <div className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-[var(--accent)]/25 blur-3xl" />
      <Container className="relative grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <BrandLogo size="footer" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            {siteConfig.tagline}
          </p>
          <div className="mt-5 space-y-1 text-sm text-white/70">
            <p>{siteConfig.locationLabel}</p>
            <p>Head Office: {siteConfig.headOffice}</p>
            <a href={`mailto:${siteConfig.email}`} className="block text-[var(--accent-soft)]">
              {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="block hover:text-white">
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Services
          </p>
          <ul className="mt-4 space-y-2">
            {featuredServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Social
          </p>
          <ul className="mt-4 space-y-2">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Apps · Web · Commerce · Growth</p>
        </Container>
      </div>
    </footer>
  );
}
