import tokens from '@rufusmai/design-system/tokens.json';

type Theme = 'light' | 'dark';

/**
 * A colour token from the rufusmai design system as a hex value, for places
 * the CSS variables don't reach: generated images and metadata.
 */
export function color(name: string, theme: Theme = 'light'): string {
  const token = tokens.color.tokens.find((token) => token.name === name);
  if (!token) {
    throw new Error(`Unknown colour token "${name}"`);
  }
  return typeof token.value === 'string' ? token.value : token.value[theme];
}

/** A hex colour as `rgba()` with the given alpha. */
export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = [1, 3, 5].map((start) =>
    parseInt(hex.slice(start, start + 2), 16)
  );
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
