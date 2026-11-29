import { useLocale, useTranslations } from 'next-intl';

import { NumiHoverCard } from './NumiHoverCard';

/**
 * "numi" with its hover card, translated on the server, so its copy doesn't
 * have to be sent to the client with the rest of the messages.
 */
export function NumiLink({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const t = useTranslations('home.about.numi');

  return (
    <NumiHoverCard
      href={`https://numi.digital/${locale}`}
      copy={{
        title: t('title'),
        description: t('description'),
        imageAlt: t('imageAlt'),
        link: t('link'),
      }}
    >
      {children}
    </NumiHoverCard>
  );
}
