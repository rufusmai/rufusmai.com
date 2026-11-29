'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * The extra projects, hidden behind a button until the visitor asks for them.
 * They are in the HTML from the start (`hidden`), so search engines see them.
 */
export function MoreProjects({
  show,
  hide,
  className,
  children,
}: {
  show: string;
  hide: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={cn('flex flex-col gap-12 lg:gap-16', className)}>
      <div className="flex justify-center">
        <Button
          variant="outline"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? hide : show}
          <ChevronDownIcon
            aria-hidden="true"
            className={cn(
              'transition-transform duration-200',
              open && 'rotate-180'
            )}
          />
        </Button>
      </div>
      <div id={id} hidden={!open} className="flex flex-col gap-16 lg:gap-24">
        {children}
      </div>
    </div>
  );
}
