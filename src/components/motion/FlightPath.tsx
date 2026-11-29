'use client';

import {
  animate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';

import {
  BeetleCard,
  type BeetleCardHandle,
} from '@/components/site/BeetleCard';
import { Logo } from '@/components/site/Logo';

type Point = { x: number; y: number };

interface Geometry {
  total: number;
  samples: { length: number; y: number }[];
}

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
const INTRO_DURATION = 2.4;
/** Time the drawn length takes to catch up with the scroll position. */
const SMOOTH_TIME = 0.25;
/** The tip of the path follows this line, as a fraction of the viewport. */
const READING_LINE = 0.6;
const SAMPLE_STEP = 6;
/** The dots of the path: each DASH long, GAP apart. */
const DASH = 5;
const GAP = 11;
/** Radius of the rounded corners between margin runs and crossings. */
const CORNER_RADIUS = 140;
/**
 * A sideways step narrower than this is straightened out: rounded with so
 * little room, it would show as a kink.
 */
const MIN_STEP = 48;
/** The Maikäfer in the icon flies towards its top right. */
const ICON_HEADING = -45;
/** Over this distance before the end the beetle turns upright to land. */
const LANDING_DISTANCE = 160;
const BEETLE_SIZE = 36;
/** Rings pulse out from the landing point once the beetle has landed. */
const PAD_SIZE = 56;
/** The path needs side margins next to the content, so wide screens only. */
const MEDIA_QUERY = '(min-width: 1280px)';
/**
 * `R~n` (or `L~n`) keeps to the margin line only where the element covers it
 * by at least this much.
 */
const COVER_INSET = 48;

/**
 * A dotted flight path that draws itself through the page as you scroll, with
 * the Maikäfer flying at its tip until it lands at the end.
 *
 * Children mark waypoints with `data-flight="x,y;x,y"`: points as fractions of
 * the element's box, connected in document order. Instead of a fraction, `x`
 * can be `L` or `R` for the middle of the left or right margin beside the page
 * content (the first `.container`). `R~n` is that margin line where the
 * element covers it (by COVER_INSET), and n px left of it, inside the page,
 * where it doesn't (`L~n` likewise to the right): so a path can start under
 * an element and only then swing out to the margin. The path runs straight
 * from waypoint to waypoint with rounded corners; on the home page it starts
 * below the hero, so the line comes out from under the photo. If the reading
 * line is already past the start on load, the path draws in up to it.
 *
 * The beetle hides an easter egg, `BeetleCard`: hovered for half a second or
 * clicked, it tells why the logo is a red Maikäfer.
 */
export function FlightPath({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const beetle = useRef<HTMLButtonElement>(null);
  const card = useRef<BeetleCardHandle>(null);
  const shown = useRef(false);
  const pad = useRef<HTMLDivElement>(null);
  const landed = useRef(false);
  /** The last painted length and the way the beetle faces (1 forwards). */
  const lastLength = useRef(0);
  const facing = useRef(1);
  const geometry = useRef<Geometry | null>(null);
  /** How many dots are drawn, -1 after a rebuild. */
  const drawnDots = useRef(-1);
  const introState = useRef<'waiting' | 'running' | 'done'>('waiting');
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollY } = useScroll();

  // The scroll position sets the goal; the drawn length eases towards it, so
  // the line and the beetle never jump.
  const follower = useRef<Follower | null>(null);

  /** Draws the path up to `length` and puts the beetle at its tip. */
  const paint = useCallback((length: number) => {
    const g = geometry.current;
    if (!g || !trail.current || !beetle.current) return;
    const at = Math.min(g.total, Math.max(0, length));
    // Scrolling back up, the beetle turns round and flies back along the path
    if (Math.abs(at - lastLength.current) > 0.5) {
      facing.current = at < lastLength.current ? -1 : 1;
    }
    lastLength.current = at;

    // Only the dots the beetle has passed, so they stay where they are. A
    // dash pattern instead of an SVG mask: Safari renders a mask in software,
    // over the whole height of the page, on every frame (half the frame rate)
    const dots = Math.max(0, Math.floor((at - DASH) / (DASH + GAP)) + 1);
    if (dots !== drawnDots.current) {
      drawnDots.current = dots;
      trail.current.style.visibility = dots ? 'visible' : 'hidden';
      if (dots) {
        trail.current.style.strokeDasharray = `${`${DASH} ${GAP} `.repeat(
          dots - 1
        )}${DASH} ${g.total}`;
      }
    }

    const tip = trail.current.getPointAtLength(at);
    const behind = trail.current.getPointAtLength(Math.max(0, at - 8));
    let rotation =
      (Math.atan2(tip.y - behind.y, tip.x - behind.x) * 180) / Math.PI -
      ICON_HEADING;
    if (facing.current < 0) rotation += 180;
    rotation = ((rotation + 540) % 360) - 180;
    const toLanding = g.total - at;
    if (toLanding < LANDING_DISTANCE && facing.current > 0) {
      rotation *= toLanding / LANDING_DISTANCE;
    }

    // Every landing sends out the rings once
    const hasLanded = toLanding < 1;
    if (hasLanded && !landed.current) pulse(pad.current);
    landed.current = hasLanded;

    // Back at the start (under the hero card) the beetle is hidden and can't
    // be hovered or clicked, and its card closes
    const visible = at > 1;
    if (visible !== shown.current) {
      shown.current = visible;
      beetle.current.style.opacity = visible ? '1' : '0';
      beetle.current.style.pointerEvents = visible ? 'auto' : '';
      if (!visible) card.current?.close();
    }
    beetle.current.style.transform = `translate(${tip.x - BEETLE_SIZE / 2}px, ${
      tip.y - BEETLE_SIZE / 2
    }px) rotate(${rotation}deg)`;
  }, []);

  /** Path length up to the reading line. */
  const lengthAtReadingLine = useCallback(() => {
    const g = geometry.current;
    const root = container.current;
    if (!g || !root) return 0;
    if (reduceMotion) return g.total;
    const line =
      window.innerHeight * READING_LINE - root.getBoundingClientRect().top;
    let length = 0;
    for (let i = 0; i < g.samples.length; i++) {
      if (g.samples[i].y > line) return length;
      length = g.samples[i].length;
    }
    // The reading line is past the end: the beetle has landed
    return g.total;
  }, [reduceMotion]);

  const startIntro = useCallback(() => {
    introState.current = 'running';
    const end = lengthAtReadingLine();
    if (reduceMotion) {
      follower.current?.jump(end);
      introState.current = 'done';
      return;
    }
    // The first flight eases in and out; afterwards the spring takes over
    animate(0, end, {
      duration: INTRO_DURATION,
      delay: 0.3,
      ease: EASE_IN_OUT,
      onUpdate: paint,
      onComplete: () => {
        follower.current?.jump(end);
        introState.current = 'done';
        follower.current?.follow(lengthAtReadingLine());
      },
    });
  }, [lengthAtReadingLine, paint, reduceMotion]);

  const build = useCallback(() => {
    const root = container.current;
    if (!root || !svg.current || !trail.current) return;
    if (!window.matchMedia(MEDIA_QUERY).matches) {
      geometry.current = null;
      return;
    }

    const box = root.getBoundingClientRect();
    const content = root.querySelector('.container')?.getBoundingClientRect();
    const margin = {
      L: content ? (content.left - box.left) / 2 : 0,
      R: content ? (content.right + box.right) / 2 - box.left : box.width,
    };
    const groups: Point[][] = [];
    root.querySelectorAll<HTMLElement>('[data-flight]').forEach((element) => {
      const rect = element.getBoundingClientRect();
      const left = rect.left - box.left;
      const right = rect.right - box.left;
      const toX = (x: string) => {
        const [side, step] = x.split('~');
        if (side !== 'L' && side !== 'R') return left + Number(x) * rect.width;
        const line = margin[side];
        if (step === undefined) return line;
        // Where the element doesn't cover the margin line, step into the page
        if (side === 'R') {
          return line <= right - COVER_INSET ? line : line - Number(step);
        }
        return line >= left + COVER_INSET ? line : line + Number(step);
      };
      groups.push(
        (element.dataset.flight ?? '').split(';').map((pair) => {
          const [x, y] = pair.split(',');
          return { x: toX(x), y: rect.top - box.top + Number(y) * rect.height };
        })
      );
    });
    const [start, ...runs] = straighten(groups.flat());
    if (!start || runs.length === 0) return;

    const path =
      `M ${start.x} ${start.y}` +
      toRoundedRuns([start, ...runs], CORNER_RADIUS);
    svg.current.setAttribute('width', String(box.width));
    svg.current.setAttribute('height', String(box.height));
    svg.current.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    trail.current.setAttribute('d', path);
    const landing = runs[runs.length - 1];
    if (pad.current) {
      pad.current.style.transform = `translate(${landing.x - PAD_SIZE / 2}px, ${
        landing.y - PAD_SIZE / 2
      }px)`;
    }

    const total = trail.current.getTotalLength();
    const samples: Geometry['samples'] = [];
    for (let length = 0; length <= total; length += SAMPLE_STEP) {
      samples.push({ length, y: trail.current.getPointAtLength(length).y });
    }

    drawnDots.current = -1;
    geometry.current = { total, samples };

    if (introState.current === 'waiting') {
      startIntro();
    } else if (introState.current === 'done') {
      paint(follower.current?.value() ?? 0);
      follower.current?.follow(lengthAtReadingLine());
    }
  }, [lengthAtReadingLine, paint, startIntro]);

  useEffect(() => {
    const instance = createFollower(paint);
    follower.current = instance;
    return () => instance.stop();
  }, [paint]);

  // Rebuild whenever the page layout changes, e.g. after fonts and images load
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(build);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    const media = window.matchMedia(MEDIA_QUERY);
    media.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener('change', schedule);
    };
  }, [build]);

  useMotionValueEvent(scrollY, 'change', () => {
    if (introState.current === 'done') {
      follower.current?.follow(lengthAtReadingLine());
    }
  });

  return (
    <div ref={container} className="relative isolate overflow-x-clip">
      <svg
        ref={svg}
        aria-hidden="true"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 -z-10 hidden xl:block"
      >
        {/* Hidden until the first paint sets its dots */}
        <path
          ref={trail}
          visibility="hidden"
          stroke="var(--primary)"
          strokeOpacity={0.55}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </svg>
      <div
        ref={pad}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 hidden xl:block"
        style={{ width: PAD_SIZE, height: PAD_SIZE }}
      >
        <span className="absolute inset-0 rounded-full border-2 border-primary opacity-0" />
        <span className="absolute inset-0 rounded-full border-2 border-primary opacity-0" />
      </div>
      <BeetleCard ref={card} openDelay={500} pinnable>
        {/* No tab stop and hidden from screen readers: the card is an extra
            for the eye, and the beetle comes before the page content. No
            `will-change`: as a layer of its own under the hero card, it put
            the hero on a layer too, which Safari placed 1px off (a light line
            along the top or bottom of the screen); repainting the small
            beetle costs next to nothing */}
        <button
          ref={beetle}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className="group pointer-events-none absolute top-0 left-0 z-20 hidden cursor-pointer opacity-0 outline-none xl:block"
          style={{ width: BEETLE_SIZE, height: BEETLE_SIZE }}
        >
          <Logo
            variant="icon"
            className="size-full transition-transform duration-200 group-hover:scale-115 group-data-[state=open]:scale-115 motion-reduce:transition-none"
          />
        </button>
      </BeetleCard>
      {children}
    </div>
  );
}

/** Two rings pulse out from the landing pad, one after the other. */
function pulse(pad: HTMLElement | null) {
  if (!pad || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  // Each ring starts invisible, so the later one doesn't show while it waits
  pad.querySelectorAll('span').forEach((ring, index) => {
    animate(
      ring,
      { scale: [0.5, 2.6], opacity: [0, 0.7, 0] },
      {
        duration: 1.4,
        delay: index * 0.35,
        ease: 'easeOut',
        opacity: { duration: 1.4, delay: index * 0.35, times: [0, 0.1, 1] },
      }
    );
  });
}

interface Follower {
  follow: (goal: number) => void;
  jump: (value: number) => void;
  value: () => number;
  stop: () => void;
}

/**
 * Moves a value towards a goal like a critically damped spring (the approach
 * of Unity's SmoothDamp): it starts from rest, eases in and out and never
 * overshoots, so the beetle can't fly past the landing point.
 */
function createFollower(onUpdate: (value: number) => void): Follower {
  let value = 0;
  let velocity = 0;
  let goal = 0;
  let frame = 0;
  let last = 0;

  const tick = (time: number) => {
    const dt = Math.min(0.064, Math.max(0.001, (time - last) / 1000));
    last = time;
    const omega = 2 / SMOOTH_TIME;
    const x = omega * dt;
    const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = value - goal;
    const step = (velocity + omega * change) * dt;
    velocity = (velocity - omega * step) * decay;
    value = goal + (change + step) * decay;

    if (Math.abs(goal - value) < 0.25 && Math.abs(velocity) < 0.5) {
      value = goal;
      velocity = 0;
      frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    onUpdate(value);
  };

  return {
    follow: (next) => {
      goal = next;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    jump: (next) => {
      cancelAnimationFrame(frame);
      frame = 0;
      value = goal = next;
      velocity = 0;
      onUpdate(value);
    },
    value: () => value,
    stop: () => {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}

/**
 * Straight segments through the points (starting where the path currently
 * is), with every corner rounded by a circular arc of up to `radius`.
 */
/**
 * Removes sideways steps narrower than MIN_STEP: the run before such a step
 * moves over onto the run after it, so the line stays straight. The hero's
 * start, under the card near its corner, lands on the margin line this way
 * on screens where the two are only a few pixels apart.
 */
function straighten(points: Point[]) {
  const result = points.map((point) => ({ ...point }));
  for (let i = 1; i < result.length; i++) {
    const step = result[i].x - result[i - 1].x;
    const sideways = Math.abs(result[i].y - result[i - 1].y) < 1;
    if (!sideways || step === 0 || Math.abs(step) >= MIN_STEP) continue;
    const from = result[i - 1].x;
    for (let j = i - 1; j >= 0 && result[j].x === from; j--) {
      result[j].x = result[i].x;
    }
  }
  return result.filter(
    (point, i) =>
      i === 0 || point.x !== result[i - 1].x || point.y !== result[i - 1].y
  );
}

function toRoundedRuns(points: Point[], radius: number) {
  let path = '';
  for (let i = 1; i < points.length; i++) {
    const corner = points[i];
    const next = points[i + 1];
    if (!next) {
      path += ` L ${corner.x} ${corner.y}`;
      break;
    }
    const before = points[i - 1];
    const inLength = Math.hypot(corner.x - before.x, corner.y - before.y);
    const outLength = Math.hypot(next.x - corner.x, next.y - corner.y);
    const into = {
      x: (corner.x - before.x) / inLength,
      y: (corner.y - before.y) / inLength,
    };
    const out = {
      x: (next.x - corner.x) / outLength,
      y: (next.y - corner.y) / outLength,
    };
    const turn = Math.acos(
      Math.min(1, Math.max(-1, into.x * out.x + into.y * out.y))
    );
    if (turn < 0.001) {
      path += ` L ${corner.x} ${corner.y}`;
      continue;
    }
    // The arc starts and ends this far from the corner
    const cut = Math.min(
      radius * Math.tan(turn / 2),
      inLength / 2,
      outLength / 2
    );
    const arcRadius = cut / Math.tan(turn / 2);
    const clockwise = into.x * out.y - into.y * out.x > 0 ? 1 : 0;
    path +=
      ` L ${corner.x - into.x * cut} ${corner.y - into.y * cut}` +
      ` A ${arcRadius} ${arcRadius} 0 0 ${clockwise} ${corner.x + out.x * cut} ${corner.y + out.y * cut}`;
  }
  return path;
}
