import { llms, loader } from 'fumadocs-core/source';
import { Icon } from '@/components/icon';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
  icon: (name) => (name ? <Icon name={name} className="size-4 shrink-0" /> : undefined),
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${page.data.description ?? ''}

${await page.data.getText('processed')}`,
});
