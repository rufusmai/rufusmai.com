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
  type CSSProperties,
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

import { HeroPhoto, STACKED_TEXT_TOP } from './HeroPhoto';
import { type HeroCard, placeHeroPhoto } from './placeHeroPhoto';

/**
 * Room the shrunk card leaves above it for the header (h-20), and below. On
 * phones less, so the card shrinks less: above, 16px below the logo.
 */
const CARD_TOP = 80;
const CARD_BOTTOM = 72;
const CARD_TOP_PHONE = 72;
const CARD_BOTTOM_PHONE = 16;
const CARD_RADIUS = 28;
/** Phones: below `sm`. */
const PHONE = '(max-width: 639.98px)';
/** Where the text sits beside Rufus rather than below his chest (`sm:landscape:`). */
const TEXT_BESIDE = '(min-width: 640px) and (orientation: landscape)';
/**
 * Where the margin lies beside the shrunk card, the flight path starts this
 * far left of it, under the card, and swings out below it.
 */
const FLIGHT_EXIT_STEP = 200;
/** The flight path's markers span the shrunk card's width. */
const FLIGHT_MARKER = {
  left: 'var(--card-side, 0px)',
  right: 'var(--card-side, 0px)',
} as const;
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
/**
 * After wheel input it counts as stopped only this much later (ms): a
 * trackpad sends nothing while the fingers rest on it, mid-scroll.
 */
const WHEEL_SETTLE_DELAY = 400;
/**
 * Coming back up, the page stops at the shrunk card. Wheel events this far
 * apart (ms) belong to separate gestures, and only a new one opens the hero.
 */
const GESTURE_GAP = 250;
/**
 * A new swipe on a trackpad can also start while the last one's momentum
 * still runs: after the card has held this long (ms), wheel steps growing
 * this many times in a row count as one.
 */
const NEW_SWIPE_AFTER = 300;
const NEW_SWIPE_STEPS = 3;
/** Wheel or key input this recent (ms) is still scrolling the page. */
const INPUT_WINDOW = 1000;
/** How far the keys scroll up at most (px); the rest go to the top. */
const KEY_STEP = 120;
/** The scroll hint's glide while it runs, so the snap doesn't cut in. */
let activeGlide: ReturnType<typeof animate> | null = null;
/**
 * Where the browser runs scroll-driven animations, the card shrinks in CSS
 * (`.hero-shrink` in globals.css, which checks the same), in step with the
 * scroll and off the main thread. From script it only moved as often as the
 * main thread got the scroll position: on iPhones about 10 times a second
 * while the toolbar slides in or out. Elsewhere script still does it. On
 * the server this is false, but the card's style is the same either way
 * until the page scrolls.
 */
/**
 * iPhones and iPads, where every browser runs on Safari's engine: only its
 * engine there knows `-webkit-touch-callout`.
 */
const IOS =
  typeof CSS !== 'undefined' && CSS.supports('-webkit-touch-callout', 'none');
const SCROLL_DRIVEN =
  typeof CSS !== 'undefined' &&
  CSS.supports('animation-timeline: view()') &&
  CSS.supports('timeline-scope: --hero-pin');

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
 * and so uncovers the header (the hero is pinned for 40svh); then the header
 * comes back on top and the page scrolls on under it.
 *
 * Where the text doesn't fit on the first screen, the hero runs on below it:
 * on phones and portrait screens, where the text starts below Rufus's chest
 * and leaves his head and chest free, and on landscape screens too short
 * for the text beside him. With the text below his chest the page first
 * scrolls through the full hero on the way down, until its bottom reaches
 * the bottom of the screen; only there it pins and shrinks into a card that
 * runs on above the screen. On the way back up the whole card comes down
 * shrunk and only grows back once its top (with Rufus's head) is in view: it
 * then pins at the top. With the text beside him it always pins at the top
 * (see usePinSide).
 *
 * Coming back up from the page, scrolling stops at the shrunk card; only
 * scrolling on from there grows it back into the full hero.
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
  const pin = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // From 0 where the card pins to 1 where it has shrunk
  const { scrollYProgress } = useScroll({
    target: pin,
    offset: ['start start', 'end start'],
  });
  // The scale at which the card leaves CARD_TOP and CARD_BOTTOM free, and
  // the height (fraction) to scale around for that
  const endScale = useMotionValue(0.88);
  const originY = useMotionValue(ORIGIN_Y);
  // 1 while a card taller than the screen with the text beside Rufus is
  // pinned at the top (see setPinSide), else 0
  const pinTop = useMotionValue(0);
  // Pinned, the card shrinks a screen-high stretch: at its bottom, or at its
  // top with the text beside Rufus; under reduced motion all of it is shown
  // shrunk. With the text below his chest it shrinks around the bottom
  // stretch at either side, so the switch (see usePinSide) changes nothing
  // once it has shrunk
  const pinnedOrigin = useTransform<number, string>(
    [originY, pinTop],
    ([origin, top]) =>
      top
        ? `50% ${(origin * 100).toFixed(4)}svh`
        : `50% calc(100% - ${((1 - origin) * 100).toFixed(4)}svh)`
  );
  const shrunkOrigin = useTransform(
    originY,
    (origin) => `50% ${(origin * 100).toFixed(4)}%`
  );
  // Only without scroll-driven animations (see SCROLL_DRIVEN); otherwise
  // they stay put and CSS shrinks the card
  const scale = useTransform<number, number>(
    [scrollYProgress, endScale],
    ([progress, end]) => (SCROLL_DRIVEN ? 1 : 1 - (1 - end) * progress)
  );
  // Rounds the corners as the card shrinks. A card taller than the screen
  // shrinks whole, so pinned at the bottom it runs on above the screen
  const clipPath = useTransform<number, string>(
    [scrollYProgress, endScale],
    ([progress, end]) => {
      if (SCROLL_DRIVEN || progress <= 0) return 'none';
      const radius = (Math.min(1, progress / 0.3) * CARD_RADIUS) / end;
      return `inset(0 round ${radius}px)`;
    }
  );
  useHeaderOnTop(scrollYProgress, !reduceMotion);
  // Before the stop and the snap, so they see the side it has switched to
  usePinSide(section, pin, card, screen, pinTop, !reduceMotion);
  useSnapOutOfShrink(pin, !reduceMotion);
  useStopAtShrunkCard(pin, !reduceMotion);
  useStopSwipeAtShrunkCard(section, pin, !reduceMotion);
  useMarkPageUnderHeader(section, pin, !reduceMotion);
  useStartShrunkAfterNavigation(
    section,
    pin,
    card,
    screen,
    pinTop,
    !reduceMotion
  );

  useEffect(() => {
    const root = card.current;
    const firstScreen = screen.current;
    const element = section.current;
    if (!root || !firstScreen || !element) return;
    const phone = window.matchMedia(PHONE);
    const update = () => {
      const top = phone.matches ? CARD_TOP_PHONE : CARD_TOP;
      const bottom = phone.matches ? CARD_BOTTOM_PHONE : CARD_BOTTOM;
      const height = reduceMotion
        ? root.offsetHeight
        : firstScreen.offsetHeight;
      const end = 1 - (top + bottom) / height;
      endScale.set(end);
      originY.set(top / (top + bottom));
      // For the shrink in CSS
      root.style.setProperty('--hero-end-scale', String(end));
      root.style.setProperty('--hero-radius', `${CARD_RADIUS / end}px`);
      // The room beside the shrunk card, for the flight path's waypoints
      element.style.setProperty(
        '--card-side',
        `${((1 - end) * root.offsetWidth) / 2}px`
      );
      // Pinned at the top (with the text beside Rufus), a card taller than
      // the screen shrinks by more than the room below it: the page below
      // moves up by the rest, so the gap stays `bottom`
      const overflow = root.offsetHeight - firstScreen.offsetHeight;
      const extra =
        reduceMotion || !beside.matches ? 0 : (1 - end) * Math.max(0, overflow);
      element.style.setProperty('--card-extra', `${extra}px`);
    };
    const beside = window.matchMedia(TEXT_BESIDE);
    const observer = new ResizeObserver(update);
    observer.observe(root);
    observer.observe(firstScreen);
    phone.addEventListener('change', update);
    beside.addEventListener('change', update);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', update);
      beside.removeEventListener('change', update);
    };
  }, [endScale, originY, reduceMotion]);

  return (
    <section
      ref={section}
      className="group/hero hero-timeline-scope hero-snap relative isolate z-30 data-pin-top:mb-[calc(-1*var(--card-extra,0px))]"
    >
      {/* Flight path: it starts under the card and runs on down the middle
          of the right margin (the section sits above the path and the
          beetle). The start sits 70svh down the screen-high stretch that pins
          and shrinks at the bottom (on the first screen, unless the hero runs
          on below it), so the card covers it at every scroll position, pinned
          at either side, and the beetle stays
          hidden while it flies home; lower down the page, it would peek out
          below the card while it grows back. On screens from about 1700px
          wide the shrunk card covers the margin line, so the path starts on
          it and comes straight out below the card. On narrower ones the line
          lies beside the card: there the path starts FLIGHT_EXIT_STEP further
          in and only swings out into the margin below the card, in an S of
          two 100px bends (half the step), which fits in the gap above the
          next section. Both markers span the shrunk card's width
          (`--card-side`) */}
      <div
        aria-hidden="true"
        data-flight={`R~${FLIGHT_EXIT_STEP},1`}
        className="pointer-events-none absolute bottom-[70svh] h-[70svh] motion-reduce:top-0 motion-reduce:bottom-auto"
        style={FLIGHT_MARKER}
      />
      {/* Where the S turns: 52px below where the page below starts, so the
          line runs 24px straight down out of the card (its bottom is
          CARD_BOTTOM above that) before the first 100px bend */}
      <div
        aria-hidden="true"
        data-flight={`R~${FLIGHT_EXIT_STEP},1;R,1`}
        className="pointer-events-none absolute top-full h-13 group-data-pin-top/hero:top-[calc(100%-var(--card-extra,0px))]"
        style={FLIGHT_MARKER}
      />
      {/* The pinned stretch: it starts where the bottom of the card reaches
          the bottom of the screen and ends at the end of the section; pinned
          at the top, it is the first 40svh of scrolling. The card shrinks
          while it crosses the top of the screen (`--hero-pin`) */}
      <div
        ref={pin}
        aria-hidden="true"
        className="hero-pin pointer-events-none absolute inset-x-0 bottom-[100svh] h-[40svh] group-data-pin-top/hero:top-0 group-data-pin-top/hero:bottom-auto"
      >
        {/* Where a phone's swipe stops on the way back up (see .hero-stop) */}
        <div className="hero-stop" />
      </div>
      {/* Pins the card once its bottom reaches the bottom of the screen, or
          at the top. The card's height (`--hero-h`) is measured by
          placeHeroPhoto */}
      <div
        suppressHydrationWarning
        className="sticky top-[calc(100svh-var(--hero-h,100svh))] group-data-pin-top/hero:top-0"
      >
        <motion.div
          ref={card}
          data-hero-card
          className="hero-shrink relative isolate flex min-h-svh items-start overflow-hidden text-white sm:landscape:items-center"
          style={
            reduceMotion
              ? {
                  // Under reduced motion the card stays in its shrunk state
                  scale: endScale,
                  borderRadius: CARD_RADIUS / endScale.get(),
                  transformOrigin: shrunkOrigin,
                }
              : { scale, clipPath, transformOrigin: pinnedOrigin }
          }
        >
          {/* The first screen, measured for the shrink and the photo */}
          <div
            ref={screen}
            aria-hidden="true"
            data-hero-screen
            className="pointer-events-none invisible absolute inset-x-0 top-0 h-svh"
          />
          <HeroPhoto alt={copy.photoAlt} />

          {/* On phones and portrait screens the text starts below Rufus's
              chest, which leaves his head and chest free */}
          <div
            // On phones as much room below as at the sides
            className="w-full px-[max(1rem,4vw)] pt-(--text-top-stacked) pb-[max(1rem,4vw)] sm:pb-16 sm:landscape:pt-16"
            style={{ '--text-top-stacked': STACKED_TEXT_TOP } as CSSProperties}
          >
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
                  // Half the padding on phones, so it fits beside Login
                  className={cn(
                    'px-3.5 text-white hover:bg-white/10 hover:text-white',
                    HERO_BUTTON
                  )}
                >
                  <Link href="/contact">
                    <MessagesSquareIcon aria-hidden="true" />
                    {copy.ctaContact}
                  </Link>
                </Button>
              </div>

              {/* The scroll hint: on phones and portrait screens centred
                  below the buttons; on landscape screens at the bottom
                  middle of the hero (the card is the nearest positioned
                  box), hidden on short ones, where it would crowd the
                  buttons */}
              <a
                href="#about"
                onClick={glideToTarget}
                className="flex flex-col items-center gap-2 self-center font-caption text-xs tracking-[0.2em] text-white/85 uppercase transition-colors hover:text-white sm:landscape:absolute sm:landscape:bottom-6 sm:landscape:left-1/2 sm:landscape:-translate-x-1/2 sm:landscape:[@media(max-height:760px)]:hidden"
              >
                {copy.scroll}
                <ArrowDownIcon className="size-4 motion-safe:animate-bounce" />
              </a>
            </div>
          </div>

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
      {/* Room for the pinned stretch */}
      <div aria-hidden="true" className="h-[40svh] motion-reduce:hidden" />
    </section>
  );
}

/** Where the pinned stretch starts and ends, as scroll positions. */
function pinnedStretch(pin: HTMLElement) {
  const start = pin.getBoundingClientRect().top + window.scrollY;
  return { start, end: start + pin.offsetHeight };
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
  pin: RefObject<HTMLElement | null>,
  card: RefObject<HTMLDivElement | null>,
  screen: RefObject<HTMLDivElement | null>,
  pinTop: MotionValue<number>,
  pinned: boolean
) {
  useLayoutEffect(() => {
    const hero = section.current;
    const element = pin.current;
    const root: HeroCard | null = card.current;
    const firstScreen = screen.current;
    if (!hero || !element || !root || !firstScreen) return;
    if (!pinned || root.placedOnPageLoad) return;
    queueMicrotask(() => {
      // A card taller than the screen starts with its top in view
      if (root.offsetHeight > firstScreen.offsetHeight + 1) {
        setPinSide(hero, pinTop, true);
      }
      const { end } = pinnedStretch(element);
      if (window.scrollY < end) window.scrollTo(0, end);
    });
  }, [section, pin, card, screen, pinTop, pinned]);
}

/**
 * Pins a card taller than the screen at the top, or back at the bottom. Only
 * with the text beside Rufus does it then shrink around its top (`pinTop`).
 */
function setPinSide(
  section: HTMLElement,
  pinTop: MotionValue<number>,
  top: boolean
) {
  section.toggleAttribute('data-pin-top', top);
  pinTop.set(top && window.matchMedia(TEXT_BESIDE).matches ? 1 : 0);
}

/**
 * Where a card taller than the screen pins. With the text below Rufus's
 * chest (phones, portrait screens) it pins at the bottom on the way down:
 * the page first scrolls through the full hero, which then shrinks whole and
 * runs on above the screen, with his head under the header. On the way back
 * up it comes down shrunk and grows at the top, with his head in view: there
 * it pins at the top. With the text beside him (short landscape screens) the
 * text would end up under the header, so it always pins at the top.
 *
 * It switches to the top as soon as the card has shrunk on the way down,
 * whatever moves the page (a finger, momentum, the status bar's scroll to
 * the top). With the text below his chest the card shrinks around its bottom
 * stretch at either side and the page below stays put (no `--card-extra`),
 * so once it has shrunk the switch changes nothing on screen and needs no
 * scroll: an earlier version moved the page and had to wait for it to rest,
 * which a flick and a tap on the status bar never gave it, so the card grew
 * back pinned at the bottom. Pinned at the top it leaves a little more room
 * above (the room it would leave below), as it comes down. Back at the top
 * of the page, with the card grown full, it switches back to the bottom,
 * which only changes the page out of view. A card that fits the screen pins
 * the same at either side.
 */
function usePinSide(
  section: RefObject<HTMLElement | null>,
  pin: RefObject<HTMLElement | null>,
  card: RefObject<HTMLDivElement | null>,
  screen: RefObject<HTMLDivElement | null>,
  pinTop: MotionValue<number>,
  pinned: boolean
) {
  useEffect(() => {
    const hero = section.current;
    const stretch = pin.current;
    const root = card.current;
    const firstScreen = screen.current;
    if (!hero || !stretch || !root || !firstScreen || !pinned) return;
    const textBeside = window.matchMedia(TEXT_BESIDE);

    const atTop = () => hero.hasAttribute('data-pin-top');
    const tall = () => root.offsetHeight > firstScreen.offsetHeight + 1;
    // Keeps what follows the hero in place on screen, where it moves (with
    // the text beside Rufus)
    const pinAtTop = (top: boolean) => {
      const next = hero.nextElementSibling;
      const before = next?.getBoundingClientRect().top ?? 0;
      setPinSide(hero, pinTop, top);
      const after = next?.getBoundingClientRect().top ?? 0;
      if (Math.abs(after - before) > 0.5) window.scrollBy(0, after - before);
    };

    const fit = () => {
      if (!tall()) {
        if (atTop()) pinAtTop(false);
      } else if (textBeside.matches && !atTop()) {
        pinAtTop(true);
      } else if (atTop()) {
        // Turned, the text may have moved beside him or below his chest
        setPinSide(hero, pinTop, true);
      }
    };
    const toTop = () => {
      if (atTop() || !tall()) return;
      if (window.scrollY < pinnedStretch(stretch).end - 1) return;
      pinAtTop(true);
    };
    const toBottom = () => {
      if (!atTop() || textBeside.matches) return;
      const top = hero.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY <= top + 1) setPinSide(hero, pinTop, false);
    };

    const onScroll = () => {
      toBottom();
      toTop();
    };

    fit();
    toTop();
    const observer = new ResizeObserver(fit);
    observer.observe(root);
    observer.observe(firstScreen);
    textBeside.addEventListener('change', fit);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      textBeside.removeEventListener('change', fit);
      window.removeEventListener('scroll', onScroll);
    };
  }, [section, pin, card, screen, pinTop, pinned]);
}

/**
 * Never lets the hero rest half shrunk, with only a thin margin round it:
 * when scrolling stops inside the pinned stretch, the page glides on to the
 * end it was heading for, the full hero going up and the card going down.
 * Before the pin (a hero that runs on below the first screen) the page
 * scrolls freely. It waits while a finger is on the screen, and a trackpad
 * resting mid-scroll gets WHEEL_SETTLE_DELAY. The glide is the browser's own
 * smooth scroll, which any scrolling stops: driven from script frame by
 * frame, it fought the scrolling Safari does on its own thread, and the
 * hero flickered back and forth. Without the pin (reduced motion) there is
 * nothing to snap.
 */
function useSnapOutOfShrink(
  pin: RefObject<HTMLElement | null>,
  pinned: boolean
) {
  useEffect(() => {
    const element = pin.current;
    if (!element || !pinned) return;
    let lastY = window.scrollY;
    let direction = 0;
    let timer = 0;
    let touching = false;
    let lastWheel = Number.NEGATIVE_INFINITY;
    // Where the glide goes, while it runs
    let gliding: number | null = null;

    const settle = () => {
      // Quiet for a while: any glide has arrived or been stopped
      gliding = null;
      if (touching || activeGlide) return;
      const { start, end } = pinnedStretch(element);
      const y = window.scrollY;
      if (y <= start + 1 || y >= end - 1 || direction === 0) return;
      gliding = direction < 0 ? start : end;
      window.scrollTo({ top: gliding, behavior: 'smooth' });
    };
    const settleLater = () => {
      window.clearTimeout(timer);
      const wheeled = performance.now() - lastWheel < WHEEL_SETTLE_DELAY;
      timer = window.setTimeout(
        settle,
        wheeled ? WHEEL_SETTLE_DELAY : SETTLE_DELAY
      );
    };
    const onScroll = () => {
      const y = window.scrollY;
      // The glide's own scrolling doesn't count as a direction
      if (gliding === null && y !== lastY) direction = Math.sign(y - lastY);
      lastY = y;
      settleLater();
    };
    // Scrolling stops the browser's glide by itself
    const interrupt = () => {
      gliding = null;
    };
    const onWheel = () => {
      lastWheel = performance.now();
      interrupt();
    };
    const onTouchStart = () => {
      touching = true;
      interrupt();
    };
    const onTouchEnd = () => {
      touching = false;
      settleLater();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', interrupt);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', interrupt);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [pin, pinned]);
}

/**
 * Coming back up from the page, the scroll stops where the card has just
 * shrunk (the end of the pinned stretch) instead of running on into the
 * full-screen hero. Only a new gesture there opens the hero: a wheel turn or
 * trackpad swipe after a pause, a fresh key press. A spinning wheel, a
 * trackpad swipe's momentum or a held key end at the card. A dragged
 * scrollbar and the hero's own glides pass, and so does touch scrolling,
 * the momentum after the finger lifts too: the phone runs that momentum
 * itself, nothing stops it, and putting the page back after every step
 * made the hero flicker on iPhones. Without the pin (reduced motion) there
 * is no full hero to stop before.
 *
 * At the card the page freezes (no overflow) until the wheel has been quiet
 * for GESTURE_GAP: only the first wheel event of a gesture can be cancelled,
 * so a trackpad swipe's momentum (wheel events) scrolls on, and putting the
 * page back after every step made it jump up and down for a second in
 * Safari. Frozen, the momentum can't move it.
 */
function useStopAtShrunkCard(
  pin: RefObject<HTMLElement | null>,
  pinned: boolean
) {
  useEffect(() => {
    const element = pin.current;
    if (!element || !pinned) return;
    const root = document.documentElement;
    const stop = () => pinnedStretch(element).end;

    // Whether scrolling up may pass the stop: not once the page has been
    // below it, until a new gesture starts on the card
    let open = window.scrollY <= stop() + 1;
    let lastY = window.scrollY;
    // When the card was reached, and the last wheel and key input
    let reached = 0;
    let lastInput = Number.NEGATIVE_INFINITY;
    let lastWheel = Number.NEGATIVE_INFINITY;
    let lastStep = 0;
    let growing = 0;
    let touching = false;
    let frozen = false;
    let thawTimer = 0;

    const thaw = () => {
      window.clearTimeout(thawTimer);
      if (!frozen) return;
      frozen = false;
      root.style.overflow = '';
      root.style.scrollbarGutter = '';
    };
    // Each wheel event while frozen (the momentum running on) holds it longer
    const thawWhenQuiet = () => {
      window.clearTimeout(thawTimer);
      thawTimer = window.setTimeout(thaw, GESTURE_GAP);
    };
    const holdAtStop = () => {
      window.scrollTo(0, stop());
      lastY = window.scrollY;
      reached = performance.now();
      if (!frozen) {
        frozen = true;
        // The gutter keeps a classic scrollbar's room, so nothing shifts
        root.style.scrollbarGutter = 'stable';
        root.style.overflow = 'hidden';
      }
      thawWhenQuiet();
    };
    // Only scrolling the user is still driving with a wheel, a trackpad or
    // keys stops, not touch scrolling
    const driven = () =>
      !activeGlide && !touching && performance.now() - lastInput < INPUT_WINDOW;

    const onScroll = () => {
      const y = window.scrollY;
      const end = stop();
      if (frozen && activeGlide) thaw();
      if (frozen) {
        // Momentum that slipped through before the freeze took hold
        if (Math.abs(y - end) > 1) window.scrollTo(0, end);
        lastY = window.scrollY;
        return;
      }
      if (y > end + 1) {
        open = false;
      } else if (!open && y < end - 1 && lastY >= end - 1) {
        // Ran past the card on the way up (a smooth wheel, a small key step,
        // a swipe's momentum): back to it
        if (driven()) {
          holdAtStop();
          return;
        }
        open = true;
      } else if (!open && lastY > end + 1) {
        reached = performance.now();
      }
      lastY = y;
    };

    const onWheel = (event: WheelEvent) => {
      // One clock for all timings (some browsers' event times differ)
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      lastInput = now;
      const step = wheelPixels(event);
      growing = Math.abs(step) > Math.abs(lastStep) ? growing + 1 : 0;
      lastStep = step;
      if (frozen) {
        // Scrolling down goes on at once; anything else waits for quiet
        if (step > 0 || event.ctrlKey || activeGlide) thaw();
        else thawWhenQuiet();
      }
      // The pin may just have switched sides, before any scroll event
      if (window.scrollY > stop() + 1) open = false;
      if (open || step >= 0 || event.ctrlKey || activeGlide) return;
      const y = window.scrollY;
      const end = stop();
      if (y > end + 1) {
        // This step would run past the card: land on it instead
        if (y + step < end) {
          event.preventDefault();
          holdAtStop();
        }
        return;
      }
      if (y < end - 1) return;
      const newSwipe =
        now - reached > NEW_SWIPE_AFTER && growing >= NEW_SWIPE_STEPS;
      if (gap > GESTURE_GAP || newSwipe) {
        open = true;
        thaw();
        return;
      }
      event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      // Any key may scroll or follow a link, which the freeze would undo
      thaw();
      const distance = keyScroll(event);
      if (!distance || event.defaultPrevented || isEditable(event.target)) {
        return;
      }
      lastInput = performance.now();
      if (window.scrollY > stop() + 1) open = false;
      if (open || activeGlide) return;
      const y = window.scrollY;
      const end = stop();
      if (y > end + 1) {
        if (y - distance < end) {
          event.preventDefault();
          window.scrollTo({ top: end, behavior: 'smooth' });
          reached = performance.now();
        }
        return;
      }
      if (y < end - 1) return;
      // A fresh press opens the hero, a held key stays at the card
      if (event.repeat) event.preventDefault();
      else open = true;
    };

    const onTouchStart = () => {
      touching = true;
      thaw();
    };
    const onTouchEnd = () => {
      touching = false;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('touchcancel', onTouchEnd);
    // A click may follow a link down the page
    window.addEventListener('pointerdown', thaw);
    return () => {
      thaw();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('pointerdown', thaw);
    };
  }, [pin, pinned]);
}

/** A wheel event's distance in pixels, whatever unit it comes in. */
function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return event.deltaY * 40;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    return event.deltaY * window.innerHeight;
  }
  return event.deltaY;
}

/** How far a key scrolls the page up (px), or 0 for any other key. */
function keyScroll(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey) return 0;
  if (event.key === 'Home') return Number.POSITIVE_INFINITY;
  if (event.key === 'ArrowUp') {
    return event.metaKey ? Number.POSITIVE_INFINITY : KEY_STEP;
  }
  if (event.metaKey) return 0;
  if (event.key === 'PageUp') return window.innerHeight;
  if (event.key === ' ' && event.shiftKey) return window.innerHeight;
  return 0;
}

/** Whether keys typed at this target edit text rather than scroll. */
function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

/**
 * Coming back up on a touch screen, a swipe stops where the card has just
 * shrunk, as a wheel or trackpad does (see useStopAtShrunkCard), and only a
 * new swipe grows the hero: a snap point the swipe may not pass
 * (`hero-snapping` on the root, see globals.css). The phone runs a swipe's
 * momentum itself, and putting the page back after every step made the hero
 * flicker. Only while the card pins at the top with the text below Rufus's
 * chest, so only on the way back up.
 *
 * Not on iPhones and iPads (IOS), in any browser there: Safari's engine
 * ignores `scroll-snap-stop`, and with any snap point it lets every swipe on
 * the page coast a fifth as far, so there a swipe runs on into the hero and
 * the snap (useSnapOutOfShrink) opens it. Without the pin (reduced motion)
 * there is no full hero to stop before.
 */
function useStopSwipeAtShrunkCard(
  section: RefObject<HTMLElement | null>,
  pin: RefObject<HTMLElement | null>,
  pinned: boolean
) {
  useEffect(() => {
    const hero = section.current;
    if (!hero || !pin.current || !pinned || IOS) return;
    const root = document.documentElement;
    const touch = window.matchMedia('(pointer: coarse)');
    const beside = window.matchMedia(TEXT_BESIDE);
    let snapping = false;

    // The card switches sides as the page scrolls (see usePinSide)
    const update = () => {
      const on =
        touch.matches && !beside.matches && hero.hasAttribute('data-pin-top');
      if (on === snapping) return;
      snapping = on;
      root.classList.toggle('hero-snapping', on);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    touch.addEventListener('change', update);
    beside.addEventListener('change', update);
    return () => {
      window.removeEventListener('scroll', update);
      touch.removeEventListener('change', update);
      beside.removeEventListener('change', update);
      root.classList.remove('hero-snapping');
    };
  }, [section, pin, pinned]);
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
  pin: RefObject<HTMLElement | null>,
  pinned: boolean
) {
  useEffect(() => {
    const element = section.current;
    const stretch = pin.current;
    if (!element || !stretch) return;
    const root = document.documentElement;
    const update = () => {
      const end = pinned
        ? pinnedStretch(stretch).end
        : element.getBoundingClientRect().top + window.scrollY;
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
  }, [section, pin, pinned]);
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
