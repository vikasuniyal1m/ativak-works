import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const cards = [
  {
    title: "Call / WhatsApp",
    body: siteConfig.phone,
    href: siteConfig.whatsappHref,
    action: "Chat now",
  },
  {
    title: "Email",
    body: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    action: "Send email",
  },
  {
    title: "Location",
    body: `${siteConfig.locationLabel} · ${siteConfig.headOffice}`,
    href: "/contact",
    action: "Remote worldwide",
  },
];

export function ContactCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card, index) => (
        <Reveal key={card.title} delay={index * 0.05}>
          <a
            href={card.href}
            target={card.href.startsWith("http") ? "_blank" : undefined}
            rel={card.href.startsWith("http") ? "noreferrer" : undefined}
            className="group block h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[var(--shadow-md)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {card.title}
            </p>
            <p className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold">
              {card.body}
            </p>
            <p className="mt-4 text-sm font-semibold text-[var(--muted)] transition group-hover:text-[var(--accent)]">
              {card.action} →
            </p>
          </a>
        </Reveal>
      ))}
      <Reveal delay={0.15} className="md:col-span-3">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-white/10 bg-[linear-gradient(135deg,var(--ink),var(--ink-2))] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
              Schedule a call
            </p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold">
              Let&apos;s talk about your idea
            </p>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Share goals, timeline, and budget range — we&apos;ll respond with a clear next step.
            </p>
          </div>
          <Button href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" size="lg">
            Schedule A Call
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
