import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';
import { appName, appUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <Image src="/logo.png" alt="" width={22} height={22} unoptimized />
          {appName}
        </>
      ),
    },
    links: [{ text: 'rendip.app', url: appUrl, external: true }],
  };
}
