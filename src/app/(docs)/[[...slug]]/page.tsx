import { source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/notebook/page';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icon';
import { getMDXComponents } from '@/components/mdx';
import { Welcome } from '@/components/welcome';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getPageImageUrl } from '@/lib/shared';

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page(props: Props) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const markdownUrl = page.url === '/' ? '/index.md' : `${page.url}.md`;

  return (
    <DocsPage toc={toc} full={page.data.full}>
      {page.url === '/' ? (
        <Welcome description={page.data.description} />
      ) : (
        <>
          <DocsTitle className="flex items-center gap-3 tracking-tight">
            {typeof page.data.icon === 'string' ? (
              <Icon name={page.data.icon} className="size-7 shrink-0" />
            ) : null}
            {page.data.heading ?? page.data.title}
          </DocsTitle>
          <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
          <div className="flex flex-row gap-2 items-center border-b pb-6">
            <MarkdownCopyButton markdownUrl={markdownUrl} />
            <ViewOptionsPopover markdownUrl={markdownUrl} />
          </div>
        </>
      )}
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.heading ?? page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
    openGraph: { images: getPageImageUrl(page).url },
  };
}
