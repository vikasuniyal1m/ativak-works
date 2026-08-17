import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function TopBar() {
  return (
    <div className="hidden border-b border-white/10 bg-[var(--ink)] text-white md:block">
      <Container className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2 text-xs sm:text-sm">
        <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1 text-white/80">
          <a href={siteConfig.phoneHref} className="shrink-0 transition hover:text-white">
            {siteConfig.phone}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="max-w-full break-all transition hover:text-white sm:break-normal"
          >
            {siteConfig.email}
          </a>
          <span className="hidden lg:inline">
            {siteConfig.locationLabel} · {siteConfig.headOffice}
          </span>
        </div>
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 font-semibold text-[var(--accent-2)] transition hover:text-white"
        >
          Chat on WhatsApp
        </a>
      </Container>
    </div>
  );
}
