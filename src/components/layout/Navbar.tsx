"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/data/navigation";
import { getGroupedServices } from "@/data/service-groups";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const groups = getGroupedServices();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function closeMenu() {
    setOpen(false);
    setMobileServicesOpen(false);
  }

  function openServices() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }

  function scheduleCloseServices() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  }

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_90%,transparent)] backdrop-blur-md">
      <Container className="relative z-50 flex h-[var(--header-h)] items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0 shrink">
          <BrandLogo priority onClick={closeMenu} />
        </div>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {mainNav.map((item) =>
            item.href === "/services" ? (
              <div
                key={item.href}
                onMouseEnter={openServices}
                onMouseLeave={scheduleCloseServices}
              >
                <Link
                  href={item.href}
                  prefetch
                  className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]"
                >
                  {item.label}
                </Link>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Button href="/contact" size="md">
            {siteConfig.ctaPrimary}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span
              className={cn(
                "block h-0.5 w-5 bg-[var(--foreground)] transition",
                open && "translate-y-2 rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-5 bg-[var(--foreground)] transition",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-5 bg-[var(--foreground)] transition",
                open && "-translate-y-2 -rotate-45",
              )}
            />
          </div>
        </button>
      </Container>

      <div
        className={cn(
          "absolute inset-x-0 top-full z-50 hidden pt-2 transition lg:block",
          servicesOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        onMouseEnter={openServices}
        onMouseLeave={scheduleCloseServices}
      >
        <Container>
          <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-lg)] sm:p-5">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {groups.map((group) => (
                <div key={group.title} className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {group.title}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {group.items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="block text-sm leading-snug text-[var(--muted)] transition hover:text-[var(--foreground)]"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <Link href="/services" className="text-sm font-semibold text-[var(--accent)]">
                View all services →
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          onClick={closeMenu}
        />
      ) : null}

      <div
        className={cn(
          "relative z-50 max-h-[min(80dvh,36rem)] overflow-y-auto border-t border-[var(--border)] bg-[var(--surface)] lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-[var(--radius-sm)] px-3 py-3 text-base font-medium text-[var(--foreground)] hover:bg-[var(--accent-soft)]"
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            className="mt-2 flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-3 text-left text-base font-medium hover:bg-[var(--accent-soft)]"
            onClick={() => setMobileServicesOpen((v) => !v)}
            aria-expanded={mobileServicesOpen}
          >
            All services
            <span className="text-[var(--accent)]">{mobileServicesOpen ? "−" : "+"}</span>
          </button>

          {mobileServicesOpen ? (
            <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--border)] p-4">
              {groups.map((group) => (
                <div key={group.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {group.title}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {group.items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          onClick={closeMenu}
                          className="block py-2 text-sm text-[var(--muted)]"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}

          <Button href="/contact" className="mt-3 w-full" onClick={closeMenu}>
            {siteConfig.ctaPrimary}
          </Button>
        </Container>
      </div>
    </header>
  );
}
