import type { ReactNode } from 'react';
import { Icon } from './icon';

/** A framed list with one labelled row per kind of technology. */
export function TechList({ children }: { children: ReactNode }) {
  return <dl className="not-prose my-6 divide-y rounded-lg border text-sm">{children}</dl>;
}

export function TechRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 p-4 sm:flex-row sm:gap-6">
      <dt className="w-36 shrink-0 text-fd-muted-foreground">{label}</dt>
      <dd className="flex flex-wrap gap-x-6 gap-y-3">{children}</dd>
    </div>
  );
}

export function Tech({ icon, name }: { icon: string; name: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-fd-foreground">
      <Icon name={icon} className="size-4 shrink-0" />
      {name}
    </span>
  );
}
