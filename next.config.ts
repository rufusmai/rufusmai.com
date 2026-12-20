import { withBotId } from 'botid/next/config';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // AVIF where the browser takes it (about a third smaller than WebP for
  // photos), WebP otherwise
  images: { formats: ['image/avif', 'image/webp'] },
  rewrites: () => [
    // Serve Umami first-party from /stats.
    {
      source: '/stats/:match*',
      destination: 'https://analytics.rufusmai.com/:match*',
    },
    // Browsers and crawlers ask for the Apple touch icon at these fixed paths
    // without reading the page's <link>; answer with the generated icon.
    { source: '/apple-touch-icon.png', destination: '/apple-icon' },
    { source: '/apple-touch-icon-precomposed.png', destination: '/apple-icon' },
  ],
};

export default withBotId(withNextIntl(nextConfig));
