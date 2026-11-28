import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';

import { type Locale, routing } from '@/i18n/routing';
import { iconDataUrl } from '@/lib/logoMarkup';
import { loadOgFonts } from '@/lib/ogFonts';
import { color, withAlpha } from '@/lib/tokens';

// The share image uses the design system's dark colours
const ground = color('background', 'dark');
const ink = color('foreground', 'dark');
const wing = color('brand-wing', 'dark');
const muted = color('muted-foreground', 'dark');

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Rufus Maiwald – rufusmai';

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'home.hero' });
  const name = 'Rufus Maiwald';
  const brands = 'rufusmai consulting · rufusmai labs';
  const fonts = await loadOgFonts({
    // The eyebrow is uppercased with CSS, so its capitals must be in the subset
    body: `${t('eyebrow').toUpperCase()}${brands}`,
    heading: name,
    serif: t('title'),
  });

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '72px 88px',
        background: `radial-gradient(circle at 80% 30%, ${withAlpha(wing, 0.28)}, transparent 55%), ${ground}`,
        color: ink,
        fontFamily: 'Geist',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            textTransform: 'uppercase',
            color: wing,
          }}
        >
          {t('eyebrow')}
        </div>
        <div
          style={{
            fontFamily: 'Bricolage Grotesque',
            fontSize: 88,
            fontWeight: 800,
            letterSpacing: -3,
            marginTop: 24,
            lineHeight: 1,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: 'Instrument Serif',
            fontStyle: 'italic',
            fontSize: 64,
            fontWeight: 400,
            color: wing,
            marginTop: 8,
          }}
        >
          {t('title')}
        </div>
        <div style={{ fontSize: 26, color: muted, marginTop: 40 }}>
          {brands}
        </div>
      </div>
      <img
        src={iconDataUrl(color('brand-ink', 'dark'), wing)}
        width={340}
        height={340}
        alt=""
      />
    </div>,
    { ...size, fonts }
  );
}
