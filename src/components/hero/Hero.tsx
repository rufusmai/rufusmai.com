'use client';

import {
  ArrowDownIcon,
  ArrowRightIcon,
  GraduationCapIcon,
  MessagesSquareIcon,
  MonitorPcIcon,
} from 'lucide-react';
import {
  animate,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Image, { type StaticImageData } from 'next/image';
import {
  type MouseEvent,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';

import lmuLogoSvg from '@/assets/education/lmu.svg';
import uhhLogoSvg from '@/assets/education/uhh.svg';
import { Eyebrow } from '@/components/site/Section';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';

import { HeroPhoto } from './HeroPhoto';
import { type HeroCard, placeHeroPhoto } from './placeHeroPhoto';

/** Room the shrunk card leaves above it for the header (h-16), and below. */
const CARD_TOP = 80;
const CARD_BOTTOM = 72;
const CARD_RADIUS = 28;
/** Scaling around this height moves the top by CARD_TOP and the bottom by CARD_BOTTOM. */
const ORIGIN_Y = CARD_TOP / (CARD_TOP + CARD_BOTTOM);
/** The hero's buttons, a size above `lg` on wider screens. */
const HERO_BUTTON =
  "sm:h-14 sm:px-8 sm:text-lg sm:[&_svg:not([class*='size-'])]:size-5";
/** Where customers log in. */
const CUSTOMER_AREA = 'https://customer.rufusmai.com';
/** The scroll hint's glide to the next section: slow in, slow out. */
const GLIDE = { duration: 1.2, ease: [0.65, 0, 0.35, 1] } as const;
/** Scrolling counts as stopped after this long without a scroll event (ms). */
const SETTLE_DELAY = 140;
/** The hero's glide into its full or shrunk state when scrolling stops halfway. */
const SNAP = { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const;
/** The scroll hint's glide while it runs, so the snap doesn't cut in. */
let activeGlide: ReturnType<typeof animate> | null = null;

/** The degrees under the subtitle, each with its university's square logo. */
const EDUCATION: { key: 'lmu' | 'uhh'; logo: StaticImageData }[] = [
  { key: 'lmu', logo: lmuLogoSvg as StaticImageData },
  { key: 'uhh', logo: uhhLogoSvg as StaticImageData },
];

export interface HeroCopy {
  eyebrow: string;
  name: string;
  title: string;
  /** The degree and the university's full name, for its logo's tooltip. */
  education: Record<
    'lmu' | 'uhh',
    { degree: string; year: string; school: string }
  >;
  /** Software engineering since …, under the degrees. */
  experience: { label: string; since: string };
  photoAlt: string;
  ctaProjects: string;
  ctaLogin: string;
  ctaContact: string;
  scroll: string;
}

/**
 * The home hero fills the screen and covers the header, which stays in its
 * place below it. Scrolling first only shrinks the hero into a rounded card
 * and so uncovers the header (the hero is pinned for the first 40svh); then
 * the header comes back on top and the page scrolls on under it.
 */
export function Hero({ copy }: { copy: HeroCopy }) {
  // The subtitle's lines (split at line breaks in the copy), as words with
  // their place in the word-by-word reveal after the two words of the name
  let revealIndex = 2;
  const titleLines = copy.title
    .split('\n')
    .map((line) =>
      line.split(' ').map((word) => ({ word, index: revealIndex++ }))
    );
  const section = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end end'],
  });
  // The scale at which the card leaves CARD_TOP and CARD_BOTTOM free
  const endScale = useMotionValue(0.88);
  const scale = useTransform<number, number>(
    [scrollYProgress, endScale],
    ([progress, end]) => 1 - (1 - end) * progress
  );
  const borderRadius = useTransform<number, number>(
    [scrollYProgress, endScale],
    ([progress, end]) => (Math.min(1, progress / 0.3) * CARD_RADIUS) / end
  );
  useHeaderOnTop(scrollYProgress, !reduceMotion);
  useSnapOutOfShrink(section, !reduceMotion);
  useMarkPageUnderHeader(section, !reduceMotion);
  useStartShrunkAfterNavigation(section, card, !reduceMotion);

  useEffect(() => {
    const root = card.current;
    if (!root) return;
    const update = () =>
      endScale.set(1 - (CARD_TOP + CARD_BOTTOM) / root.offsetHeight);
    const observer = new ResizeObserver(update);
    observer.observe(root);
    return () => observer.disconnect();
  }, [endScale]);

  return (
    <section
      ref={section}
      className="relative isolate z-30 h-[140svh] motion-reduce:h-svh"
    >
      {/* Flight path: it starts in the middle of the right margin, where it
          runs on straight down the page (the section sits above the path and
          the beetle). The start sits within the first screen, 70svh down: on
          screens from about 1700px wide the card, pinned while it shrinks,
          covers that at every scroll position, so the beetle stays hidden
          while it flies home. On narrower ones the margin lies beside the
          shrunk card, so the line runs down beside it. Lower down the page,
          the start would peek out below the card while it grows back. */}
      <div
        aria-hidden="true"
        data-flight="R,1"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70svh]"
      />
      <div className="sticky top-0 h-svh">
        <motion.div
          ref={card}
          data-hero-card
          className="relative isolate flex h-full items-end overflow-hidden text-white sm:landscape:items-center"
          style={{
            // Under reduced motion the card stays in its shrunk state
            scale: reduceMotion ? endScale : scale,
            borderRadius: reduceMotion
              ? CARD_RADIUS / endScale.get()
              : borderRadius,
            transformOrigin: `50% ${ORIGIN_Y * 100}%`,
          }}
        >
          <HeroPhoto alt={copy.photoAlt} />

          <div className="w-full px-[max(1rem,4vw)] pt-10 pb-12 sm:py-16">
            {/* The entrance is in CSS, so the text shows before the scripts
                load (on slow connections that takes seconds) */}
            <div
              data-hero-text
              // Beside Rufus on landscape screens, narrow enough to leave him room;
              // portrait screens stack them, with the text at the bottom
              className="flex flex-col items-start gap-6 sm:landscape:max-w-[50vw] lg:landscape:max-w-[58vw]"
            >
              <div
                data-hero-measure
                className="animate-hero-rise motion-reduce:animate-none"
              >
                <Eyebrow className="text-base text-white sm:text-lg">
                  {copy.eyebrow}
                </Eyebrow>
              </div>

              <h1 className="font-extrabold tracking-[-0.035em]">
                <span className="block text-[clamp(2.75rem,min(9.4vw,16svh),11rem)] leading-[1.02] sm:whitespace-nowrap">
                  {copy.name.split(' ').map((word, index) => (
                    <Word key={`name-${index}`} index={index}>
                      {word}
                    </Word>
                  ))}
                </span>
                {/* The lower line is set in Instrument Serif italic, in a light
                    terracotta that holds up on the photo */}
                <span className="block font-serif text-[clamp(1.875rem,min(5.6vw,10svh),7rem)] leading-[1.05] font-normal tracking-[-0.01em] text-[color-mix(in_oklch,var(--primary)_45%,white)] italic">
                  {titleLines.map((line, lineIndex) => (
                    // One line each, as written in the copy; phones may wrap
                    <span
                      key={lineIndex}
                      className="block sm:whitespace-nowrap"
                    >
                      {line.map(({ word, index }) => (
                        <Word
                          key={`title-${index}`}
                          index={index}
                          // Counts the italic overhang into the measured width
                          className="pr-[0.08em]"
                        >
                          {word}
                        </Word>
                      ))}
                    </span>
                  ))}
                </span>
              </h1>

              <ul
                data-hero-measure
                className="flex animate-hero-rise flex-col gap-2.5 text-xl font-medium text-white/90 motion-reduce:animate-none sm:text-2xl"
                style={{ animationDelay: '0.45s' }}
              >
                {EDUCATION.map(({ key, logo }) => {
                  const { degree, year, school } = copy.education[key];
                  return (
                    <li key={key} className="flex gap-3">
                      <GraduationCapIcon
                        aria-hidden="true"
                        className="mt-[0.15em] size-[1.15em] shrink-0 text-white"
                      />
                      {/* The logo runs on right after the last word, also
                          when the line wraps on phones. It only names the
                          university on hover: the tooltip is no control, and
                          the name is the alt text */}
                      <span>
                        {degree}{' '}
                        {/* The year and the logo stay together when the line
                            wraps on phones */}
                        <span className="whitespace-nowrap">
                          <span className="text-white/60">{year}</span>
                          <Tooltip disableHoverableContent>
                            <TooltipTrigger asChild>
                              <Image
                                src={logo}
                                alt={school}
                                className="ml-2.5 inline-block size-5 rounded-[2px] align-[-0.2em] sm:size-6"
                              />
                            </TooltipTrigger>
                            <TooltipContent>{school}</TooltipContent>
                          </Tooltip>
                        </span>
                      </span>
                    </li>
                  );
                })}
                <li className="flex gap-3">
                  <MonitorPcIcon
                    aria-hidden="true"
                    className="mt-[0.15em] size-[1.15em] shrink-0 text-white"
                  />
                  <span>
                    {copy.experience.label}{' '}
                    <span className="text-white/60">
                      {copy.experience.since}
                    </span>
                  </span>
                </li>
              </ul>

              <div
                data-hero-measure
                className="mt-4 flex animate-hero-rise flex-wrap gap-3 motion-reduce:animate-none"
                style={{ animationDelay: '0.6s' }}
              >
                <Button asChild size="lg" className={cn('group', HERO_BUTTON)}>
                  {/* Glides down to the projects, like the scroll hint */}
                  <a href="#projects" onClick={glideToTarget}>
                    {copy.ctaProjects}
                    <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className={cn(
                    'group border-white/50 bg-white/10 text-white hover:border-white hover:text-white',
                    HERO_BUTTON
                  )}
                >
                  {/* The customer area is its own app */}
                  <a href={CUSTOMER_AREA}>
                    {copy.ctaLogin}
                    <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className={cn(
                    'text-white hover:bg-white/10 hover:text-white',
                    HERO_BUTTON
                  )}
                >
                  <Link href="/contact">
                    <MessagesSquareIcon aria-hidden="true" />
                    {copy.ctaContact}
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <a
            href="#about"
            onClick={glideToTarget}
            // Hidden where it would crowd the buttons: stacked and short screens
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-caption text-xs tracking-[0.2em] text-white/85 uppercase transition-colors hover:text-white sm:landscape:flex [@media(max-height:760px)]:hidden"
          >
            {copy.scroll}
            <ArrowDownIcon className="size-4 motion-safe:animate-bounce" />
          </a>

          {/* Places the photo before the first paint (see placeHeroPhoto).
              Inlined as HTML: the browser runs it while parsing the page,
              and React leaves it alone */}
          <div
            hidden
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: `<script>(${placeHeroPhoto.toString()})()</script>`,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Follows an in-page link in one eased glide instead of a jump, so the hero
 * visibly shrinks into its card on the way. It lands where the plain link
 * would (scroll margin and padding included) and then sets the hash, so the
 * URL and the keyboard focus start match the plain link. A wheel, touch or
 * key stops it. Under reduced motion the link jumps as usual.
 */
function glideToTarget(event: MouseEvent<HTMLAnchorElement>) {
  const { hash } = event.currentTarget;
  const target = hash ? document.querySelector<HTMLElement>(hash) : null;
  if (
    !target ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }
  event.preventDefault();

  const offset = (value: string) => Number.parseFloat(value) || 0;
  const top =
    target.getBoundingClientRect().top +
    window.scrollY -
    offset(getComputedStyle(document.documentElement).scrollPaddingTop) -
    offset(getComputedStyle(target).scrollMarginTop);

  const interrupts = ['wheel', 'touchstart', 'keydown'] as const;
  const stop = () => {
    glide.stop();
    if (activeGlide === glide) activeGlide = null;
  };
  const glide = animate(window.scrollY, top, {
    ...GLIDE,
    onUpdate: (y) => window.scrollTo(0, y),
    onComplete: () => {
      window.location.hash = hash;
    },
  });
  activeGlide = glide;
  for (const type of interrupts) {
    window.addEventListener(type, stop, { once: true, passive: true });
  }
  void glide.finished.then(() => {
    if (activeGlide === glide) activeGlide = null;
    for (const type of interrupts) window.removeEventListener(type, stop);
  });
}

/**
 * The full-screen hero is only for the first view of the site: after a
 * client-side navigation to the home page (another page, the language
 * switcher) the page starts at the end of the pinned stretch, with the hero
 * already shrunk into its card. A full page load is told by the inline
 * script, which only runs then and marks the card (`placedOnPageLoad`). The
 * scroll waits for a microtask, so it lands after the router's own scroll to
 * the top, and still before the paint. A page restored further down (a link
 * to an anchor, going back) stays where it is.
 */
function useStartShrunkAfterNavigation(
  section: RefObject<HTMLElement | null>,
  card: RefObject<HTMLDivElement | null>,
  pinned: boolean
) {
  useLayoutEffect(() => {
    const element = section.current;
    const root: HeroCard | null = card.current;
    if (!element || !root || !pinned || root.placedOnPageLoad) return;
    queueMicrotask(() => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      const end = top + element.offsetHeight - window.innerHeight;
      if (window.scrollY < end) window.scrollTo(0, end);
    });
  }, [section, card, pinned]);
}

/**
 * Never lets the hero rest half shrunk, with only a thin margin round it:
 * when scrolling stops inside the pinned stretch, the page glides on to the
 * end it was heading for, the full hero going up and the card going down.
 * It waits while a finger is on the screen, and a wheel, touch or key stops
 * the glide. Without the pin (reduced motion) there is nothing to snap.
 */
function useSnapOutOfShrink(
  section: RefObject<HTMLElement | null>,
  pinned: boolean
) {
  useEffect(() => {
    const element = section.current;
    if (!element || !pinned) return;
    let lastY = window.scrollY;
    let direction = 0;
    let timer = 0;
    let touching = false;
    let snap: ReturnType<typeof animate> | null = null;

    const settle = () => {
      if (touching || snap || activeGlide) return;
      const start = element.getBoundingClientRect().top + window.scrollY;
      const end = start + element.offsetHeight - window.innerHeight;
      const y = window.scrollY;
      if (y <= start + 1 || y >= end - 1 || direction === 0) return;
      const current = animate(y, direction < 0 ? start : end, {
        ...SNAP,
        onUpdate: (value) => window.scrollTo(0, value),
      });
      snap = current;
      void current.finished.then(() => {
        if (snap === current) snap = null;
      });
    };
    const onScroll = () => {
      const y = window.scrollY;
      // The snap's own scrolling doesn't count as a direction
      if (!snap && y !== lastY) direction = Math.sign(y - lastY);
      lastY = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, SETTLE_DELAY);
    };
    const interrupt = () => {
      snap?.stop();
      snap = null;
    };
    const onTouchStart = () => {
      touching = true;
      interrupt();
    };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, SETTLE_DELAY);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('keydown', interrupt);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    return () => {
      interrupt();
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('keydown', interrupt);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [section, pinned]);
}

/**
 * Marks the root element with `data-hero-under` once the page runs on under
 * the header, past the end of the pinned stretch, so the header only takes
 * its docked look (border, glass) then and not while the hero still uncovers
 * it, nor while the shrunk card rests just below it (see SiteHeader).
 * Without the pin the card is shrunk from the start, so any scroll counts.
 */
function useMarkPageUnderHeader(
  section: RefObject<HTMLElement | null>,
  pinned: boolean
) {
  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const root = document.documentElement;
    const update = () => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      const end = pinned
        ? top + element.offsetHeight - window.innerHeight
        : top;
      root.toggleAttribute('data-hero-under', window.scrollY > end + 1);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      root.removeAttribute('data-hero-under');
    };
  }, [section, pinned]);
}

/**
 * Marks the root element with `data-hero-passed` once the hero has shrunk
 * all the way, so the header goes back on top of the page (see SiteHeader).
 * The card then sits just below the header, so the switch doesn't show.
 * Without the pin (reduced motion) the header is always on top.
 */
function useHeaderOnTop(progress: MotionValue<number>, pinned: boolean) {
  useEffect(() => {
    const root = document.documentElement;
    const update = (value: number) =>
      root.toggleAttribute('data-hero-passed', !pinned || value >= 0.999);
    // At the very top (and in macOS's rubber-band overscroll above it) the
    // header stays hidden, so it never shows behind the hero
    const atTop = () =>
      root.toggleAttribute('data-hero-top', pinned && window.scrollY <= 0);
    // No rubber-band bounce above the hero: it would pull the page down and
    // show the page background and header above it
    root.style.overscrollBehaviorY = 'none';
    update(progress.get());
    atTop();
    const unsubscribe = progress.on('change', update);
    window.addEventListener('scroll', atTop, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', atTop);
      root.removeAttribute('data-hero-passed');
      root.removeAttribute('data-hero-top');
      root.style.overscrollBehaviorY = '';
    };
  }, [progress, pinned]);
}

function Word({
  children,
  index,
  className,
}: {
  children: string;
  index: number;
  className?: string;
}) {
  // The word rises out of a mask. Clipping at the word's own box cut off
  // descenders such as the g in Instrument Serif in some browsers, which put the
  // baseline lower in the line, so the mask reaches past the box on all sides:
  // 0.25em below for descenders, more around for italic overhangs and accents.
  // `hero-word` starts the word below that edge.
  return (
    <span
      data-hero-measure
      className={cn(
        'inline-block pb-[0.08em] align-bottom [clip-path:inset(-0.5em_-0.5em_-0.25em)]',
        className
      )}
    >
      <span
        className="inline-block animate-hero-word motion-reduce:animate-none"
        style={{ animationDelay: `${0.1 + index * 0.08}s` }}
      >
        {children}
      </span>
      {/* A no-break space: a plain one would collapse at the end of the block */}
      {' '}
    </span>
  );
}
