'use client';

import { LoaderCircleIcon } from 'lucide-react';
import Image from 'next/image';
import { type CSSProperties, useLayoutEffect, useRef } from 'react';

import { heroPhoto } from '@/content/profile';
import { cn } from '@/lib/utils';

import { placeHeroPhoto } from './placeHeroPhoto';

/**
 * How dark the veil gets, left of where the landscape is at its softest. It
 * covers the whole height and fades out towards Rufus.
 */
const VEIL = 0.65;
/** The landscape stays sharp this far past the photo (fraction of its width). */
const SHARP_REACH = 0.12;
/**
 * Length of the fade from sharp to soft (fraction of the photo width). Its
 * outer end, `SHARP_REACH + FADE` past the photo, is where the veil starts.
 */
const FADE = 0.95;
/**
 * The veil is gone this far past the middle of the gap between text and Rufus
 * (fraction of the photo width). Its last stretch is faint, so little of it
 * shows on him.
 */
const VEIL_PAST_GAP = 0.6;
/**
 * How much longer the upper bend of the veil's S-curve is than the lower one.
 * 1 is a symmetric S; above 1 the veil stays dark longer behind the text and
 * fades out over a shorter stretch before Rufus.
 */
const VEIL_HOLD = 1.3;
/**
 * The cuts on top of the softest one, from soft to sharp. Each is opaque up
 * to `from` and gone at `to`, as fractions of `FADE` past `SHARP_REACH` on
 * both sides of the photo, so the landscape softens in overlapping steps.
 * `yarn hero:assets` cuts each a little wider than it shows.
 */
const STEPS = {
  md: { from: 0.55, to: 1 },
  sm: { from: 0.25, to: 0.7 },
  sharp: { from: 0, to: 0.45 },
} as const;
/**
 * Where the photo softens downwards into the softest cut, in photo heights
 * from its top: on phones and portrait screens just above the top of the
 * text, below the chest; on landscape screens too short for the text
 * (`data-tall`) just below the jacket, towards the photo's bottom edge at the
 * bottom of the first screen. Below that edge the softest cut runs on,
 * mirrored.
 */
const SOFTEN_DOWN_FROM = { stacked: heroPhoto.chest - 0.03, wide: 0.8 };
/**
 * The steps downwards: each cut is opaque up to `from` and gone at `to`, in
 * photo heights below SOFTEN_DOWN_FROM.
 */
const DOWN_STEPS = {
  md: { from: 0.1, to: 0.2 },
  sm: { from: 0.05, to: 0.15 },
  sharp: { from: 0, to: 0.1 },
} as const;
/**
 * Until the sharp photo is in, the sharpest blurred cut (`sm`) is blurred
 * this much more (fraction of the photo height), about as soft as `md`. On
 * its own it looks like a low-quality photo of Rufus rather than a blur.
 */
const LOADING_BLUR = 0.015;
/**
 * The extra blur, on while `data-sharp="loading"` and eased out as the sharp
 * photo fades in. It comes on at once, so the first paint has it.
 */
const LOADING_SOFTEN =
  'transition-[filter] duration-700 ease-out-expo motion-reduce:transition-none [[data-sharp=loading]_&]:blur-(--loading-blur) [[data-sharp=loading]_&]:transition-none';
/** On phones and portrait screens the top of the head sits this far down. */
const STACKED_HEAD_TOP = '3.75rem';
/**
 * On phones and portrait screens the text starts just below the chest
 * (`heroPhoto.chest`), with Rufus's head and chest free above it.
 */
export const STACKED_TEXT_TOP = `calc(${STACKED_HEAD_TOP} + (100svh - ${STACKED_HEAD_TOP}) * ${((heroPhoto.chest - heroPhoto.headTop) / (1 - heroPhoto.headTop)).toFixed(4)})`;

/**
 * On landscape screens the top of Rufus's head rises this far above the top
 * of the text, the caption over the name. The photo is sized to match.
 */
const HEAD_ABOVE_CAPTION = '2.5rem';

/** Left edge of the photo: Rufus's middle sits at `--person-x`. */
const PHOTO_LEFT = `calc(var(--person-x) - var(--photo-w) * ${heroPhoto.personCenter})`;
/**
 * The sharp cut is served for its displayed width: the photo is about 55vw
 * wide beside the text and wider than the screen when stacked.
 */
const SHARP_WIDTH = 1 + 2 * heroPhoto.reach.sharp;
/** The photo with the landscape above it, which fades into the sky. */
const PANORAMA = {
  height: `calc(var(--photo-h) * ${1 + heroPhoto.top})`,
  maskImage:
    'linear-gradient(to bottom, transparent, black calc(var(--photo-h) * 0.08))',
} as const;
const SHARP_SIZES = [
  `(min-width: 1024px) and (orientation: landscape) ${Math.round(55 * SHARP_WIDTH)}vw`,
  `(min-width: 640px) and (orientation: landscape) ${Math.round(100 * SHARP_WIDTH)}vw`,
  `${Math.round(220 * SHARP_WIDTH)}vw`,
].join(', ');

/**
 * Rufus with the landscape around him, softer the further it is from him,
 * under a veil for the white text. An inline script (`placeHeroPhoto`) sets
 * the measured `--text-right` and `--text-top` and `data-tall` on it before
 * the first paint; the fallbacks only apply without scripts. The photo ends
 * at the bottom of the first screen and is sized so the top of the head
 * rises `HEAD_ABOVE_CAPTION` above the caption, with Rufus centred in the
 * space right of the text. Phones and portrait screens have no room beside
 * the text: there he stands just below the top, centred, and the text
 * starts below his chest, where the photo softens into the softest cut. On
 * landscape screens too short for the text the hero runs on below the first
 * screen, and the photo softens towards its bottom edge. Below that edge
 * the softest cut runs on, mirrored (`SOFTEN_DOWN_FROM`, `DOWN_STEPS`).
 *
 * While the page loads it builds up from what arrives first: a tiny blurred
 * panorama inlined in the page, then the blurred cuts (about 30 KB), and the
 * sharp photo fades in over them once it is in. Until then the sharpest cut
 * is blurred further (`LOADING_BLUR`) and a spinner sits over Rufus.
 */
export function HeroPhoto({ alt }: { alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  // The inline script only runs on a full page load. After a client-side
  // navigation or a hot reload the photo places itself, before the paint.
  useLayoutEffect(
    () =>
      placeHeroPhoto(root.current?.closest<HTMLElement>('[data-hero-card]')),
    []
  );

  return (
    <div
      ref={root}
      data-hero-photo
      // The inline script sets the measurements before React hydrates
      suppressHydrationWarning
      // On landscape screens without `data-tall` the downward softening sits
      // below the photo, out of sight
      className="absolute inset-0 -z-10 overflow-hidden [--down-at:var(--down-at-stacked)] [--down-shift:0px] [--head-top:var(--head-top-stacked)] [--person-x:50%] sm:landscape:[--down-at:var(--down-at-wide)] sm:landscape:[--down-shift:100svh] sm:landscape:[--head-top:var(--head-top-wide)] sm:landscape:[--person-x:var(--person-x-wide)] sm:landscape:data-tall:[--down-shift:0px]"
      style={
        {
          backgroundColor: heroPhoto.sky,
          // `--head-top` is where the top of Rufus's head sits in the hero
          '--photo-h': `calc((100svh - var(--head-top)) / ${1 - heroPhoto.headTop})`,
          '--photo-w': `calc(var(--photo-h) * ${heroPhoto.aspect})`,
          '--head-top-stacked': STACKED_HEAD_TOP,
          '--head-top-wide': `calc(var(--text-top, 40svh) - ${HEAD_ABOVE_CAPTION})`,
          '--person-x-wide': 'calc((var(--text-right, 55vw) + 100%) / 2)',
          // From the top of the cuts, which show the landscape above the photo
          '--down-at-stacked': `calc(var(--photo-h) * ${(heroPhoto.top + SOFTEN_DOWN_FROM.stacked).toFixed(4)})`,
          '--down-at-wide': `calc(var(--photo-h) * ${(heroPhoto.top + SOFTEN_DOWN_FROM.wide).toFixed(4)})`,
          '--loading-blur': `calc(var(--photo-h) * ${LOADING_BLUR})`,
        } as CSSProperties
      }
    >
      {/* The photo and the landscape above it, which fades into the sky. Its
          bottom edge is the bottom of the first screen */}
      <div
        className="absolute inset-x-0"
        style={{ ...PANORAMA, bottom: 'calc(100% - 100svh)' }}
      >
        <BlurredCut size="lg" placeholder={heroPhoto.placeholder} />
        {(['md', 'sm'] as const).map((size) => (
          <BlurredCut
            key={size}
            size={size}
            mask={softenAround(STEPS[size], DOWN_STEPS[size])}
            className={size === 'sm' ? LOADING_SOFTEN : undefined}
          />
        ))}
        {/* Masked across the whole hero, like the blurred cuts; fades in
            over them once loaded */}
        <div
          className="absolute inset-0 transition-opacity duration-700 ease-out-expo motion-reduce:transition-none [[data-sharp=loading]_&]:opacity-0"
          style={{
            maskImage: softenAround(STEPS.sharp, DOWN_STEPS.sharp),
            maskComposite: 'intersect',
          }}
        >
          <div
            className="absolute inset-y-0"
            style={cutBox(heroPhoto.reach.sharp)}
          >
            <Image
              src={heroPhoto.src}
              alt={alt}
              fill
              preload
              sizes={SHARP_SIZES}
              className="object-cover"
            />
          </div>
        </div>
      </div>
      {/* Below the first screen the softest cut runs on, mirrored at the
          photo's bottom edge, so the two meet without a seam. It overlaps
          the photo by 2px: the image edges are drawn half transparent and
          would leave a light line */}
      <div
        className="absolute inset-x-0 -scale-y-100"
        style={{ ...PANORAMA, top: 'calc(100svh - 2px)' }}
      >
        <BlurredCut size="lg" placeholder={heroPhoto.placeholder} />
      </div>

      {/* Over the whole height, as dark as the landscape is soft */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden sm:landscape:block"
        style={{ backgroundImage: veilFade() }}
      />
      {/* On phones and portrait screens the text follows below his chest */}
      <div
        aria-hidden="true"
        className="absolute inset-0 sm:landscape:hidden"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent calc(var(--text-top, ${STACKED_TEXT_TOP}) - 5rem), ${shade(VEIL)} calc(var(--text-top, ${STACKED_TEXT_TOP}) - 0.5rem), ${shade(VEIL + 0.1)})`,
        }}
      />

      {/* Until the sharp photo is in, a spinner over Rufus, halfway down
          what shows of him: to the text on phones and portrait screens, to
          the bottom of the first screen beside the text. It shows at once
          and fades out */}
      <div
        aria-hidden="true"
        className="invisible absolute top-(--spinner-y) left-(--person-x) grid size-10 -translate-1/2 place-items-center rounded-full bg-foreground/40 text-white opacity-0 transition-[opacity,visibility] duration-300 motion-reduce:transition-none sm:landscape:top-(--spinner-y-wide) [[data-sharp=loading]_&]:visible [[data-sharp=loading]_&]:opacity-100 [[data-sharp=loading]_&]:transition-none"
        style={
          {
            '--spinner-y': `calc((var(--head-top-stacked) + var(--text-top, ${STACKED_TEXT_TOP})) / 2)`,
            '--spinner-y-wide': 'calc((var(--head-top-wide) + 100svh) / 2)',
          } as CSSProperties
        }
      >
        <LoaderCircleIcon className="size-5 animate-spin" />
      </div>
    </div>
  );
}

/**
 * One of the blurred cuts, lined up with the photo and masked across the
 * whole hero. They are small and already blurred, so they are served as they
 * are.
 */
function BlurredCut({
  size,
  mask,
  placeholder,
  className,
}: {
  size: keyof typeof heroPhoto.blur;
  /** Mask layers, intersected. */
  mask?: string;
  /** A tiny version of the same cut, shown until it has loaded. */
  placeholder?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('absolute inset-0', className)}
      style={{ maskImage: mask, maskComposite: mask && 'intersect' }}
    >
      <div
        className="absolute inset-y-0 bg-size-[100%_100%] bg-no-repeat"
        style={{
          ...cutBox(heroPhoto.reach[size]),
          backgroundImage: [heroPhoto.blur[size].src, placeholder]
            .filter(Boolean)
            .map((url) => `url("${url}")`)
            .join(', '),
        }}
      />
    </div>
  );
}

/**
 * Where a cut sits: `reach` photo widths past the photo on both sides. Set
 * with `left`, not `background-position`, where `%` (in `--person-x`) would
 * mean something else.
 */
function cutBox(reach: number) {
  return {
    left: `calc(${PHOTO_LEFT} - var(--photo-w) * ${reach})`,
    width: `calc(var(--photo-w) * ${1 + 2 * reach})`,
  };
}

/**
 * A cut's mask across the hero: opaque over the photo and `from` past it on
 * both sides, gone at `to` (fractions of `FADE` past `SHARP_REACH`). The
 * landscape only softens past the photo's edges, so on the right it shows on
 * wide screens only.
 */
function fadeOut({ from, to }: { from: number; to: number }) {
  const past = (step: number) =>
    `var(--photo-w) * ${(SHARP_REACH + step * FADE).toFixed(4)}`;
  const right = `${PHOTO_LEFT} + var(--photo-w)`;
  return `linear-gradient(to right, transparent calc(${PHOTO_LEFT} - ${past(to)}), black calc(${PHOTO_LEFT} - ${past(from)}), black calc(${right} + ${past(from)}), transparent calc(${right} + ${past(to)}))`;
}

/**
 * A cut's mask downwards: opaque up to `from` and gone at `to`, in photo
 * heights below `--down-at` (SOFTEN_DOWN_FROM). On landscape screens
 * without `data-tall`, `--down-shift` moves it below the cut, so it stays
 * opaque.
 */
function fadeDown({ from, to }: { from: number; to: number }) {
  const below = (step: number) =>
    `calc(var(--down-at) + var(--photo-h) * ${step} + var(--down-shift))`;
  return `linear-gradient(to bottom, black ${below(from)}, transparent ${below(to)})`;
}

/** A cut's masks to the sides and downwards, to be intersected. */
function softenAround(
  sides: { from: number; to: number },
  down: { from: number; to: number }
) {
  return `${fadeOut(sides)}, ${fadeDown(down)}`;
}

/**
 * The veil is at full strength up to where the landscape is at its softest
 * (`SHARP_REACH + FADE` left of the photo) and fades out from there until
 * past the gap between the text and Rufus (`VEIL_PAST_GAP` past its middle).
 * It follows smootherstep, which starts and ends without a bend, so neither
 * end shows as an edge, run on `t ** VEIL_HOLD` instead of `t`: that keeps
 * both ends smooth and moves the steepest part away from the text.
 */
function veilFade() {
  const from = `${PHOTO_LEFT} - var(--photo-w) * ${(SHARP_REACH + FADE).toFixed(4)}`;
  const gapMiddle = `(var(--text-right, 55vw) + var(--person-x) - var(--photo-w) * ${heroPhoto.personCenter - heroPhoto.personLeft}) / 2`;
  const to = `${gapMiddle} + var(--photo-w) * ${VEIL_PAST_GAP}`;
  const STOPS = 16;
  const stops = Array.from({ length: STOPS + 1 }, (_, index) => {
    const t = index / STOPS;
    const s = t ** VEIL_HOLD;
    const eased = s * s * s * (s * (6 * s - 15) + 10);
    return `${shade(VEIL * (1 - eased))} calc(${from} + (${to} - (${from})) * ${t.toFixed(4)})`;
  });
  return `linear-gradient(to right, ${stops.join(', ')})`;
}

/** The ink colour at `alpha`, for the veil. */
function shade(alpha: number) {
  return `color-mix(in oklab, var(--foreground) ${Math.round(alpha * 100)}%, transparent)`;
}
