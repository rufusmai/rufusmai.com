import { cn } from '@/lib/utils';

/** The dot in a project's status badge: pulsing while live, still once over. */
export function StatusDot({ ended }: { ended?: boolean }) {
  return (
    <span
      className={cn(
        'size-2 rounded-full',
        ended ? 'bg-muted-foreground/50' : 'animate-pulse-dot bg-primary'
      )}
    />
  );
}
