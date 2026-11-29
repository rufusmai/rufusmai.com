'use client';

import { useTranslations } from 'next-intl';
import {
  type Ref,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';

import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

/** Time to move the mouse from the beetle onto the card before it closes. */
const CLOSE_DELAY = 150;

export interface BeetleCardHandle {
  close: () => void;
}

/**
 * An easter egg on the Maikäfer: resting the mouse on it for `openDelay` ms
 * opens a card on why the logo is a red Maikäfer, which closes again when the
 * mouse leaves. The card follows the beetle when it moves.
 *
 * With `pinnable`, the beetle is a button: a click opens the card at once (or
 * keeps a hovered card open) and moves the focus into it, and it then stays
 * open until a click or the focus goes elsewhere, Escape, or another click on
 * the beetle. Without, the beetle is only an anchor, so a click goes to
 * whatever it sits in (the logo link in the header).
 */
export function BeetleCard({
  ref,
  openDelay,
  pinnable = false,
  children,
}: {
  ref?: Ref<BeetleCardHandle>;
  openDelay: number;
  pinnable?: boolean;
  /** The beetle, or an element over it; a button if `pinnable`. */
  children: React.ReactElement;
}) {
  const t = useTranslations('common.beetle');
  const titleId = useId();
  const bodyId = useId();
  const [mode, setMode] = useState<'closed' | 'hover' | 'pinned'>('closed');
  const content = useRef<HTMLDivElement>(null);
  const timers = useRef({ open: 0, close: 0 });

  const clearTimers = () => {
    window.clearTimeout(timers.current.open);
    window.clearTimeout(timers.current.close);
  };

  const close = () => {
    clearTimers();
    setMode('closed');
  };

  useImperativeHandle(ref, () => ({ close }));

  useEffect(() => {
    const pending = timers.current;
    return () => {
      window.clearTimeout(pending.open);
      window.clearTimeout(pending.close);
    };
  }, []);

  const enterBeetle = (event: React.PointerEvent) => {
    if (event.pointerType === 'touch') return;
    window.clearTimeout(timers.current.close);
    timers.current.open = window.setTimeout(() => {
      setMode((current) => (current === 'closed' ? 'hover' : current));
    }, openDelay);
  };

  const enterCard = (event: React.PointerEvent) => {
    if (event.pointerType === 'touch') return;
    window.clearTimeout(timers.current.close);
  };

  // Leaving the beetle or the card closes a hovered card, not a pinned one
  const leave = (event: React.PointerEvent) => {
    if (event.pointerType === 'touch') return;
    window.clearTimeout(timers.current.open);
    timers.current.close = window.setTimeout(() => {
      setMode((current) => (current === 'hover' ? 'closed' : current));
    }, CLOSE_DELAY);
  };

  const click = (event: React.MouseEvent) => {
    // Instead of the trigger's toggle, which would close a hovered card
    event.preventDefault();
    if (mode === 'pinned') {
      close();
      return;
    }
    clearTimers();
    // A closed card takes the focus as it opens, a hovered one is open already
    if (mode === 'hover') content.current?.focus({ preventScroll: true });
    setMode('pinned');
  };

  return (
    <Popover
      open={mode !== 'closed'}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      {pinnable ? (
        <PopoverTrigger
          asChild
          onPointerEnter={enterBeetle}
          onPointerLeave={leave}
          onClick={click}
        >
          {children}
        </PopoverTrigger>
      ) : (
        <PopoverAnchor
          asChild
          onPointerEnter={enterBeetle}
          onPointerLeave={leave}
          // A click (on the link) before the delay is up must not open it later
          onPointerDown={close}
        >
          {children}
        </PopoverAnchor>
      )}
      <PopoverContent
        ref={content}
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        // The flying beetle keeps moving while the card is open
        updatePositionStrategy="always"
        className="w-72 sm:w-80"
        onOpenAutoFocus={(event) => {
          if (mode !== 'pinned') event.preventDefault();
        }}
        // The beetle is no tab stop, so the focus doesn't go back to it
        onCloseAutoFocus={(event) => event.preventDefault()}
        onPointerEnter={enterCard}
        onPointerLeave={leave}
      >
        <p id={titleId} className="font-semibold">
          {t('title')}
        </p>
        <p id={bodyId} className="mt-1.5 text-sm text-background/70">
          {t('body')}
        </p>
      </PopoverContent>
    </Popover>
  );
}
