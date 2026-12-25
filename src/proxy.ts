import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!isMarkdownPreferred(request) || /\.[a-z]+$/.test(pathname)) return NextResponse.next();

  // `/page.md` is resolved by the rewrites of the Next.js config
  const page = pathname === '/' ? '/index' : pathname;
  return NextResponse.rewrite(new URL(`${page}.md`, request.nextUrl), {
    // this URL has two representations, selected by `Accept`
    headers: { Vary: 'Accept' },
  });
}

export const config = {
  matcher: ['/((?!_next|api/|og/|llms).*)'],
};
