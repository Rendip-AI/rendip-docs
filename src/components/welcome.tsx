import Link from 'fumadocs-core/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

/** The opening of the home page. It takes the place of the page title. */
export function Welcome({ description }: { description?: string }) {
  return (
    <header className="relative isolate mb-4 overflow-hidden rounded-2xl border px-6 py-10 sm:px-10 sm:py-14">
      <Image
        src="/logo-large.png"
        alt=""
        width={640}
        height={640}
        priority
        className="pointer-events-none absolute -right-20 top-1/2 -z-10 hidden w-80 max-w-none -translate-y-1/2 -rotate-12 select-none sm:block"
      />
      <div className="sm:max-w-[58%]">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Welcome to Rendip
        </h1>
        {description ? (
          <p className="mt-4 text-base text-fd-muted-foreground text-pretty">{description}</p>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
          <Link
            href="/quickstart"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            Quickstart
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link
            href="/rendip-walpole"
            className="inline-flex items-center rounded-lg border bg-fd-background px-4 py-2.5 transition-colors hover:bg-fd-accent"
          >
            Meet rendip-walpole
          </Link>
        </div>
      </div>
    </header>
  );
}
