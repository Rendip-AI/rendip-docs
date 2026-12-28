import Link from 'fumadocs-core/link';
import Image from 'next/image';
import { products, type Product } from '@/lib/products';
import { Icon } from './icon';

function Status({ available }: { available: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-fd-muted-foreground">
      <span
        aria-hidden
        className={`size-1.5 rounded-full ${available ? 'bg-emerald-500' : 'bg-amber-500'}`}
      />
      {available ? 'Available' : 'In development'}
    </span>
  );
}

function ProductCard({ product, wide }: { product: Product; wide: boolean }) {
  const { name, href, icon, description, available, picture } = product;
  return (
    <Link
      href={href}
      className={`group flex min-w-0 overflow-hidden rounded-xl border bg-fd-card transition-colors hover:border-fd-primary/40 ${wide ? 'flex-col @lg:col-span-2 @2xl:flex-row' : 'flex-col'}`}
    >
      <span className={`flex min-w-0 flex-col gap-3 p-6 ${wide ? '@2xl:w-2/5 @2xl:shrink-0 @2xl:py-8' : ''}`}>
        <Icon name={icon} className="size-6" />
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-medium text-fd-foreground">{name}</span>
          <Status available={available} />
        </span>
        <span className="text-sm text-fd-muted-foreground text-pretty">{description}</span>
      </span>
      {wide && picture ? (
        <span className="relative block aspect-[16/9] min-w-0 flex-1 overflow-hidden border-t bg-fd-muted @2xl:aspect-auto @2xl:border-t-0 @2xl:border-l">
          {(['light', 'dark'] as const).map((theme) => (
            <Image
              key={theme}
              src={`${picture}-${theme}.png`}
              alt=""
              fill
              sizes="(min-width: 1024px) 720px, 100vw"
              className={`object-cover object-left-top ${theme === 'light' ? 'dark:hidden' : 'hidden dark:block'}`}
            />
          ))}
        </span>
      ) : null}
    </Link>
  );
}

/** One card per product from `src/lib/products.ts`. */
export function Products() {
  return (
    <div className="not-prose my-6 @container">
      <div className="grid grid-cols-1 gap-4 @lg:grid-cols-2">
        {products.map((product, index) => (
          <ProductCard key={product.name} product={product} wide={index === 0} />
        ))}
      </div>
    </div>
  );
}
