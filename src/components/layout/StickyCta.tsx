import { siteConfig } from "@/data/site";

export function StickyCta() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 lg:hidden">
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-11 items-center justify-center rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white shadow-[var(--shadow-lg)] transition hover:brightness-110"
      >
        WhatsApp
      </a>
      <a
        href={siteConfig.phoneHref}
        className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-foreground)] shadow-[var(--shadow-lg)] transition hover:bg-[var(--accent-hover)]"
      >
        Call Us
      </a>
    </div>
  );
}
