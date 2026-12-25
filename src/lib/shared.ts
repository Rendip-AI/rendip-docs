import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Rendip Docs';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
export const appUrl = 'https://rendip.app';
export const docsRoute = '/';
export const docsImageRoute = '/og';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
