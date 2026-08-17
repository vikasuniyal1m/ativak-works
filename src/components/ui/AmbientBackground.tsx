import { cn } from "@/lib/cn";

type Variant = "soft" | "mesh" | "grid" | "glow" | "dark";

const variants: Record<Variant, string> = {
  soft: "bg-[var(--background)]",
  mesh: "bg-[radial-gradient(ellipse_at_top,var(--hero-mesh),var(--background)_55%)]",
  grid: "bg-[var(--background)] bg-grid",
  glow: "bg-[radial-gradient(circle_at_20%_20%,var(--hero-glow),transparent_35%),radial-gradient(circle_at_80%_0%,var(--accent-soft),transparent_30%),var(--background)]",
  dark: "bg-[linear-gradient(160deg,var(--ink)_0%,var(--ink-2)_45%,var(--ink-3)_100%)]",
};

export function AmbientBackground({
  variant = "soft",
  className,
  children,
}: {
  variant?: Variant;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden", variants[variant], className)}>
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.035]" />
      {children}
    </div>
  );
}
