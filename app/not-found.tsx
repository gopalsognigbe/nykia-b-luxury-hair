import { Container } from "@/components/ui/Container";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center py-stack-lg">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="mb-stack-sm font-body text-label-md uppercase text-deep-gold">
            Page Not Found
          </p>
          <h1 className="mb-stack-sm font-headline text-headline-md text-primary">
            This page doesn&apos;t exist
          </h1>
          <p className="mb-stack-md font-body text-body-md text-on-surface-variant">
            The page you&apos;re looking for may have moved or is no longer
            available.
          </p>
          <div className="flex flex-col gap-stack-sm sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded bg-primary px-gutter py-stack-sm font-body text-label-md text-on-primary transition-colors hover:bg-deep-gold"
            >
              Back to Home
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded border border-primary px-gutter py-stack-sm font-body text-label-md text-primary transition-colors hover:bg-surface-container-low"
            >
              Browse the Collection
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
