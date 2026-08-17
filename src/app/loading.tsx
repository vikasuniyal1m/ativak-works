export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-16">
      <span
        className="nav-spinner h-9 w-9 rounded-full border-[3px] border-[var(--accent-soft)] border-t-[var(--accent)]"
        aria-hidden
      />
      <div className="text-center">
        <p className="font-[family-name:var(--font-display)] text-lg font-semibold">
          Loading page…
        </p>
        <p className="mt-1 text-sm text-[var(--muted)]">Just a moment</p>
      </div>
      <div className="mt-2 h-1.5 w-48 overflow-hidden rounded-full bg-[var(--accent-soft)]">
        <div className="route-loading-bar h-full w-full rounded-full bg-[var(--accent)]" />
      </div>
    </div>
  );
}
