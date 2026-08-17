import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="group rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] px-5 py-6 text-center shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[var(--shadow-md)]">
      <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
        <AnimatedCounter value={value} />
      </p>
      <p className="mt-2 text-sm text-[var(--muted)]">{label}</p>
    </div>
  );
}
