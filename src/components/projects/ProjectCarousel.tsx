'use client';

import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import {
  Children,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** From `md` on, two cards sit side by side. */
const TWO_UP = '(min-width: 48rem)';

/**
 * An arrow beside the cards from `sm` on, centred on them (the track has
 * 1.5rem of room above them and 3rem below). From `xl` on it sits fully
 * outside the container; below, the page margin is too narrow, so it sits at
 * the screen edge and overlaps the cards a little. A disabled arrow fades out.
 */
const ARROW =
  'bg-card shadow-card sm:absolute sm:top-[calc(50%-0.75rem)] sm:z-10 sm:-translate-y-1/2 sm:disabled:opacity-0';

interface ProjectCarouselProps {
  /** The section header above the cards. */
  header: ReactNode;
  /** Shown right of the header, e.g. a link to all projects. */
  action?: ReactNode;
  labels: {
    carousel: string;
    previous: string;
    next: string;
    /** One per slide, e.g. "Project 2 of 3". */
    slides: string[];
  };
  /** One card per slide. */
  children: ReactNode;
}

/**
 * Project cards in a row that moves one card at a time, with the arrow
 * buttons or the left and right arrow keys. Shows one card on phones and two
 * from `md` on; the slide widths and offsets are pure CSS, so the server
 * render already sits at the first card.
 */
export function ProjectCarousel({
  header,
  action,
  labels,
  children,
}: ProjectCarouselProps) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(2);
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const trackId = useId();

  const last = Math.max(0, slides.length - perView);
  const current = Math.min(index, last);

  const move = useCallback(
    (step: -1 | 1) =>
      setIndex((value) => Math.max(0, Math.min(last, value + step))),
    [last]
  );

  useEffect(() => {
    const query = window.matchMedia(TWO_UP);
    const update = () => setPerView(query.matches ? 2 : 1);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // The arrow keys move the cards while focus is in the carousel or on its
  // arrows, or while it is on screen and nothing else has focus
  useEffect(() => {
    const element = root.current;
    const cards = track.current;
    if (!element || !cards) return;

    const observer = new IntersectionObserver(
      ([entry]) => (inView.current = entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(cards);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey) return;
      if (event.metaKey || event.shiftKey) return;

      const focused = document.activeElement;
      const focusInside = element.contains(focused);
      const nothingFocused = !focused || focused === document.body;
      if (!focusInside && !(nothingFocused && inView.current)) return;

      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [move]);

  return (
    <div ref={root}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {header}
        {action}
      </div>

      {/* Holds the arrows beside the cards, outside the clipped track */}
      <div className="relative mt-4 sm:-mb-12">
        <div
          ref={track}
          id={trackId}
          role="region"
          aria-roledescription="carousel"
          aria-label={labels.carousel}
          // Room for the cards' shadows and hover lift inside the clipping
          className="-mx-4 overflow-hidden px-4 pt-6 pb-12 sm:-mx-6 sm:px-6"
        >
          <Stagger as="ul" className="flex gap-6">
            {slides.map((slide, slideIndex) => {
              const visible =
                slideIndex >= current && slideIndex < current + perView;

              return (
                <li
                  key={slideIndex}
                  aria-roledescription="slide"
                  aria-label={labels.slides[slideIndex]}
                  inert={!visible}
                  className="w-full shrink-0 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:w-[calc((100%-1.5rem)/2)]"
                  style={{
                    transform: `translateX(calc(${-current} * (100% + 1.5rem)))`,
                    opacity: visible ? 1 : 0,
                  }}
                >
                  <StaggerItem className="h-full">{slide}</StaggerItem>
                </li>
              );
            })}
          </Stagger>
        </div>
        {last > 0 && (
          // A row under the card on phones, beside the cards from `sm` on
          <div className="-mt-6 flex justify-center gap-3 sm:contents">
            <Button
              variant="outline"
              size="icon"
              aria-label={labels.previous}
              aria-controls={trackId}
              disabled={current === 0}
              onClick={() => move(-1)}
              className={cn(ARROW, 'sm:-left-6 lg:-left-8 xl:-left-16')}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={labels.next}
              aria-controls={trackId}
              disabled={current === last}
              onClick={() => move(1)}
              className={cn(ARROW, 'sm:-right-6 lg:-right-8 xl:-right-16')}
            >
              <ArrowRightIcon />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
