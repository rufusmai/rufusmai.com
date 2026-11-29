'use client';

import { useLocale } from 'next-intl';
import { useSyncExternalStore } from 'react';

import { email } from '@/content/email';

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

/**
 * The contact address of the page's language as a mailto link, kept out of
 * the page's HTML. On the server, and until the page is hydrated, it is
 * rendered without its @, which CSS draws: it reads right, but neither the
 * HTML nor a copy of it holds the address. Once hydrated it is a real link.
 * Crawlers that run scripts (search engines) still see it; harvesters that
 * scan the HTML don't. `children` go first inside it, e.g. an icon.
 */
export function EmailLink({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const user = email.user[useLocale()];
  const hydrated = useSyncExternalStore(subscribe, onClient, onServer);

  // The address in one span, so a flex `className` doesn't space its parts
  if (!hydrated) {
    return (
      <span className={className}>
        {children}
        <span>
          {user}
          <span className="before:content-['@']" />
          {email.domain}
        </span>
      </span>
    );
  }
  return (
    <a href={`mailto:${user}@${email.domain}`} className={className}>
      {children}
      <span>
        {user}@{email.domain}
      </span>
    </a>
  );
}
