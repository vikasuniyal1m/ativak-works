import { cn } from "@/lib/cn";

/**
 * Lightweight CSS reveal — no Framer Motion (faster page opens).
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={cn("reveal-up", className)}
      style={{ animationDelay: `${Math.min(delay, 0.15)}s` }}
    >
      {children}
    </div>
  );
}
