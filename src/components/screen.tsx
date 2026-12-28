import Image from 'next/image';

/** The app's main area is 1104 px wide in every picture, taken at twice the size. */
const WIDTH = 1104;

/** A picture of the app from `public/factory`, in the reader's own theme. */
export function Screen({ name, height, alt }: { name: string; height: number; alt: string }) {
  return (
    <span className="not-prose my-6 block overflow-hidden rounded-xl border">
      {(['light', 'dark'] as const).map((theme) => (
        <Image
          key={theme}
          src={`/factory/${name}-${theme}.png`}
          alt={alt}
          width={WIDTH * 2}
          height={height * 2}
          sizes="(min-width: 1024px) 860px, 100vw"
          className={theme === 'light' ? 'w-full dark:hidden' : 'hidden w-full dark:block'}
        />
      ))}
    </span>
  );
}
