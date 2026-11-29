'use client';

import { ExternalLinkIcon } from 'lucide-react';
import Image, { type StaticImageData } from 'next/image';

import numiHero from '@/assets/numi/numi-hero.webp';
import numiMark from '@/assets/numi/numi-mark.svg';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card';

export type NumiCopy = {
  title: string;
  description: string;
  imageAlt: string;
  link: string;
};

/**
 * "numi" in the about text, in semibold with a dotted underline: a link to
 * numi's site that shows a card about the company on hover or keyboard
 * focus: its mark and a 16:9 cut of the numi.digital home page hero (both in
 * `src/assets/numi`, taken from numi.digital), a short description and a
 * link.
 */
export function NumiHoverCard({
  children,
  href,
  copy,
}: {
  children: React.ReactNode;
  href: string;
  copy: NumiCopy;
}) {
  return (
    <HoverCard openDelay={150} closeDelay={120}>
      <HoverCardTrigger asChild>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          // A row of round dots just under the word, in the text colour made
          // a little transparent, hints that there is more behind it; drawn as
          // a background for wider spacing than a dotted text decoration. They
          // darken with the word on hover.
          className="bg-[radial-gradient(circle,color-mix(in_oklch,currentColor_50%,transparent)_1px,transparent_1.5px)] bg-[length:7px_4px] bg-bottom bg-repeat-x font-semibold transition-colors duration-200 hover:text-foreground"
        >
          {children}
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-72 whitespace-normal sm:w-80">
        <div className="flex items-center gap-2.5">
          <Image
            src={numiMark as StaticImageData}
            alt=""
            className="h-6 w-auto"
          />
          <p className="font-semibold">{copy.title}</p>
        </div>
        <Image
          src={numiHero}
          alt={copy.imageAlt}
          placeholder="blur"
          sizes="(min-width: 640px) 288px, 256px"
          className="mt-3 aspect-video w-full rounded-lg object-cover"
        />
        <p className="mt-3 text-sm text-background/70">{copy.description}</p>
        {/* The light terracotta of the hero's serif line, readable on dark */}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[color-mix(in_oklch,var(--primary)_45%,white)] underline-offset-4 hover:underline"
        >
          {copy.link}
          <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
        </a>
      </HoverCardContent>
    </HoverCard>
  );
}
