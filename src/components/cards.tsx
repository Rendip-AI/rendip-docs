import Link from 'fumadocs-core/link';
import type { ReactNode } from 'react';
import { Icon } from './icon';

/** Linked cards, two in a row; `compact` fits three. */
export function Cards({ compact, children }: { compact?: boolean; children: ReactNode }) {
  return (
    <div className="not-prose my-6 @container">
      <div
        className={
          compact
            ? 'grid grid-cols-2 gap-3 @lg:grid-cols-3'
            : 'grid grid-cols-1 gap-3 @lg:grid-cols-2'
        }
      >
        {children}
      </div>
    </div>
  );
}

type CardProps = { icon: string; title: string; href: string; children?: ReactNode };

export function Card({ icon, title, href, children }: CardProps) {
  return (
    <Link
      href={href}
      className="flex items-start gap-3 rounded-lg border bg-fd-card p-4 transition-colors hover:border-fd-primary/40 hover:bg-fd-accent/50"
    >
      <Icon name={icon} className="mt-px size-5 shrink-0" />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-fd-foreground">{title}</span>
        {children ? (
          <span className="mt-1 block text-sm text-fd-muted-foreground">{children}</span>
        ) : null}
      </span>
    </Link>
  );
}
