import type { Locale } from '@/i18n/routing';

/**
 * The contact address, kept in two parts: no source file, script or page
 * holds it in one piece, so address harvesters that scan HTML or scripts
 * don't find it. Pages show it with `EmailLink`.
 */
export const email = {
  user: { de: 'hallo', en: 'hello' } satisfies Record<Locale, string>,
  domain: 'rufusmai.com',
} as const;

/** The whole address, for server-side use only (the contact form's receiver). */
export function emailAddress(locale: Locale) {
  return `${email.user[locale]}@${email.domain}`;
}
