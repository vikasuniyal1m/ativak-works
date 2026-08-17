"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Visible route-change indicator (NProgress-style).
 * Starts on internal link clicks; finishes when the URL actually changes.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showLabel, setShowLabel] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const finish = useCallback(() => {
    clearTimers();
    setProgress(100);
    const hide = window.setTimeout(() => {
      setActive(false);
      setShowLabel(false);
      setProgress(0);
    }, 220);
    timers.current.push(hide);
  }, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    setActive(true);
    setShowLabel(false);
    setProgress(12);

    const label = window.setTimeout(() => setShowLabel(true), 280);
    timers.current.push(label);

    const steps = [
      { at: 120, value: 35 },
      { at: 320, value: 55 },
      { at: 700, value: 72 },
      { at: 1400, value: 85 },
      { at: 2600, value: 92 },
    ];

    steps.forEach(({ at, value }) => {
      const id = window.setTimeout(() => {
        setProgress((current) => (current < value ? value : current));
      }, at);
      timers.current.push(id);
    });
  }, [clearTimers]);

  // Finish when navigation lands
  useEffect(() => {
    if (!active) return;
    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  // Start on internal link / same-origin navigation clicks
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (
          url.pathname === window.location.pathname &&
          url.search === window.location.search
        ) {
          return;
        }
      } catch {
        return;
      }

      start();
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [start]);

  // Browser back / forward
  useEffect(() => {
    function onPopState() {
      start();
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [start]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  if (!active) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[300] h-[3px] bg-[color-mix(in_srgb,var(--accent)_20%,transparent)]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-label="Loading page"
      >
        <div
          className="h-full bg-[linear-gradient(90deg,var(--accent),var(--accent-2))] shadow-[0_0_12px_var(--accent-glow)] transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {showLabel ? (
        <div className="pointer-events-none fixed inset-0 z-[290] flex items-start justify-center pt-24 sm:pt-28">
          <div className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] px-4 py-2.5 shadow-[var(--shadow-md)] backdrop-blur-md">
            <span className="nav-spinner h-4 w-4 rounded-full border-2 border-[var(--accent-soft)] border-t-[var(--accent)]" />
            <span className="text-sm font-medium text-[var(--foreground)]">Loading…</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
