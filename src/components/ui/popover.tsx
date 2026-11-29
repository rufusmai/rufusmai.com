'use client';

import { Popover as PopoverPrimitive } from 'radix-ui';

import { cn } from '@/lib/utils';

/**
 * A card that opens beside its trigger, dark with an arrow like the tooltip
 * and the hover card. It can hold the focus and closes when a click or the
 * focus goes elsewhere, or on Escape.
 */
const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;
/** Positions the card at this element instead of the trigger. */
const PopoverAnchor = PopoverPrimitive.Anchor;

function PopoverContent({
  className,
  sideOffset = 6,
  collisionPadding = 16,
  children,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          'z-50 origin-(--radix-popover-content-transform-origin) rounded-xl bg-foreground p-4 text-background shadow-lift outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
          className
        )}
        {...props}
      >
        {children}
        <PopoverPrimitive.Arrow
          width={14}
          height={7}
          className="fill-foreground"
        />
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger };
