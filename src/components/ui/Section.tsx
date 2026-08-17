import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  containerClassName?: string;
  atmosphere?: "none" | "mesh" | "grid" | "glow";
};

export function Section({
  children,
  className,
  id,
  containerClassName,
  atmosphere = "none",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-10 sm:py-12 lg:py-14",
        atmosphere === "mesh" &&
          "bg-[radial-gradient(ellipse_at_top,var(--hero-mesh),transparent_60%)]",
        atmosphere === "grid" && "bg-grid",
        atmosphere === "glow" &&
          "bg-[radial-gradient(circle_at_top_right,var(--hero-glow),transparent_40%),radial-gradient(circle_at_bottom_left,var(--page-glow),transparent_35%)]",
        className,
      )}
    >
      {atmosphere !== "none" ? (
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.03]" />
      ) : null}
      <Container className={cn("relative", containerClassName)}>{children}</Container>
    </section>
  );
}
