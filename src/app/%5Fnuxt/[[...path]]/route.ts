/**
 * /_nuxt held the build assets of the former Nuxt site. They are gone for
 * good, and a 410 lets crawlers drop them sooner than a 404 would. The proxy
 * skips /_nuxt, so these paths never get a locale prefix.
 */
export function GET() {
  return new Response('Gone\n', {
    status: 410,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
