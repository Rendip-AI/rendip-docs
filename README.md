# rendip-docs

Source of docs.rendip.app. Built with Fumadocs on Next.js.

```bash
npm install
npm run dev
```

Pages are MDX files in `content/docs`. Each folder has a `meta.json` that sets the menu order; the three folders at the top are the tabs in the header.

Only document what people can use today: the `rendip` version on PyPI and the MCP server running at api.rendip.app. The CLI README in the main repository can be ahead of the published package.

## Deploy

Coolify builds the `Dockerfile`. Port 3000, domain `https://docs.rendip.app`. Set the build argument `NEXT_PUBLIC_SITE_URL` if the domain changes.
