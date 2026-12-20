'use client';

import { useLocale } from 'next-intl';
import { useSyncExternalStore } from 'react';

import { email } from '@/content/email';

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

/**
 * The contact address of the page's language (or the address `to`, e.g.
 * StickerPulse's reports) as a mailto link, kept out of the page's HTML. On
 * the server, and until the page is hydrated, it is
 * rendered without its @, which CSS draws: it reads right, but neither the
 * HTML nor a copy of it holds the address. Once hydrated it is a real link.
 * Crawlers that run scripts (search engines) still see it; harvesters that
 * scan the HTML don't. `children` go first inside it, e.g. an icon.
 */
export function EmailLink({
  className,
  children,
  to,
}: {
  className?: string;
  children?: React.ReactNode;
  /** Another address than the contact address, in two parts (`@/content/email`) */
  to?: { user: string; domain: string };
}) {
  const contact = email.user[useLocale()];
  const user = to?.user ?? contact;
  const domain = to?.domain ?? email.domain;
  const hydrated = useSyncExternalStore(subscribe, onClient, onServer);

  // The address in one span, so a flex `className` doesn't space its parts
  if (!hydrated) {
    return (
      <span className={className}>
        {children}
        <span>
          {user}
          <span className="before:content-['@']" />
          {domain}
        </span>
      </span>
    );
  }
  return (
    <a href={`mailto:${user}@${domain}`} className={className}>
      {children}
      <span>
        {user}@{domain}
      </span>
    </a>
  );
}
