'use client';

import { MessagesSquareIcon } from 'lucide-react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { LocaleSwitcher } from '@/components/i18n/LocaleSwitcher';
import { Button } from '@/components/ui/button';
import { Link, usePathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';

import { BeetleCard } from './BeetleCard';
import { Logo, LOGO_MARK_AREA } from './Logo';
import { MobileNav } from './MobileNav';
import { isNavItemActive, NAV_ITEMS } from './navItems';

export function SiteHeader() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 16));
  // On the home page the header takes its scrolled look (border, glass,
  // compact height) only once the page runs on under it past the shrunk hero
  // (`data-hero-under`, set by Hero). Until then it sits bare and full height
  // in the space the shrinking card leaves above it.
  const onHome = pathname === '/';

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        'border-transparent bg-transparent',
        scrolled &&
          (onHome
            ? '[[data-hero-under]_&]:border-border/80 [[data-hero-under]_&]:bg-background/75 [[data-hero-under]_&]:backdrop-blur-xl'
            : 'border-border/80 bg-background/75 backdrop-blur-xl'),
        // On the home page the header stays in place below the hero, which
        // covers it and uncovers it as it shrinks; once the hero has shrunk
        // (`data-hero-passed`, set by Hero) or the header holds the keyboard
        // focus, it is back on top. At the very top it is hidden
        // (`data-hero-top`), so overscrolling never shows it behind the hero.
        // Keyboard focus means `:focus-visible`: a link clicked with the mouse
        // keeps the focus after the navigation (and gets it back when the
        // browser tab is shown again), which must not lift the header.
        onHome
          ? 'z-0 has-focus-visible:z-40 [[data-hero-passed]_&]:z-40 [[data-hero-top]_&:not(:has(:focus-visible))]:opacity-0'
          : 'z-40'
      )}
    >
      <a
        href="#content"
        className="sr-only rounded-full bg-button px-4 py-2 text-button-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        {t('skipToContent')}
      </a>
      <div
        className={cn(
          'container flex h-20 items-center justify-between gap-4 transition-[height] duration-300',
          scrolled && (onHome ? '[[data-hero-under]_&]:h-16' : 'h-16')
        )}
      >
        <Link
          href="/"
          className="-ml-1 rounded-md p-1 transition-opacity hover:opacity-80"
          aria-label={`rufusmai – ${t('home')}`}
        >
          <span className="relative block">
            <Logo className="h-8 w-auto sm:h-9" title="rufusmai" />
            {/* Hovering the Maikäfer (not the wordmark) shows the easter egg
                card; a click still goes to the link */}
            <BeetleCard openDelay={1000}>
              <span
                aria-hidden="true"
                className="absolute"
                style={LOGO_MARK_AREA}
              />
            </BeetleCard>
          </span>
        </Link>

        {/* Hover and the current page share one look, as in the customer
            portal's sidebar: a terracotta pill. The header is transparent over
            the page, so the pill is `primary` at 10% rather than the opaque
            `accent`, which stood out as a pale patch on anything darker than
            the page. Terracotta text holds 4.5:1 on it over `background`. */}
        <nav aria-label={t('primary')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 hover:bg-primary/10 hover:text-primary',
                      active
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground'
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LocaleSwitcher />
          <Button asChild size="sm" className="ml-2 hidden md:inline-flex">
            <Link href="/contact">
              <MessagesSquareIcon aria-hidden="true" />
              {tCommon('getInTouch')}
            </Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
