import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
        404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-[var(--muted)]">
        That link doesn’t exist or was moved. Head back to {siteConfig.name} and keep exploring.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/" size="lg">
          Go home
        </Button>
        <Button href="/contact" variant="secondary" size="lg">
          Contact us
        </Button>
      </div>
      <p className="mt-6 text-sm text-[var(--muted)]">
        Or browse{" "}
        <Link href="/services" className="font-semibold text-[var(--accent)]">
          services
        </Link>
        ,{" "}
        <Link href="/portfolio" className="font-semibold text-[var(--accent)]">
          portfolio
        </Link>
        , or{" "}
        <Link href="/process" className="font-semibold text-[var(--accent)]">
          process
        </Link>
        .
      </p>
    </Container>
  );
}
