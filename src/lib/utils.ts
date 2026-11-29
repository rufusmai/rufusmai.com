import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The site's own font sizes (`--text-*` in the @theme block of
// src/app/globals.css). Without them tailwind-merge reads `text-caption` and
// the others as text colours and drops them next to `text-primary` and co.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'h2', 'h3', 'lead', 'caption'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
