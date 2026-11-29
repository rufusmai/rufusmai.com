/**
 * Places the hero photo. On a full page load the hero inlines it as a script
 * right after its markup, so it runs before the first paint and doesn't wait
 * for the app's scripts, which take seconds on a slow connection. After a
 * client-side navigation or a hot reload no inline script runs, so the photo
 * also calls it when it mounts, with the card.
 *
 * It measures the hero and sets, in px, `--hero-h` (the card's height) on
 * the card's sticky wrapper, which pins it once its bottom reaches the bottom
 * of the screen, and on the photo (`[data-hero-photo]`) `--text-right` (the
 * right edge of the text) and `--text-top` (the top of the caption over the
 * name). Where the card runs on below the first screen (`[data-hero-screen]`,
 * 100svh high) the photo carries `data-tall`. It keeps them up to date as
 * fonts load and the screen resizes. Offsets ignore the card's transform, so
 * the shrink doesn't move them. Until the sharp image is in, the photo
 * carries `data-sharp="loading"`, so the image can fade in over the blurred
 * cuts, which stay extra soft until then, under a spinner. A second call on the same card replaces the first one's observer.
 * Returns a function that stops it.
 *
 * Called by the inline script, it marks the card with `placedOnPageLoad`,
 * so the hero knows the page was loaded in full (see Hero).
 *
 * It must stay self-contained: it is inlined with `toString()`.
 */
export function placeHeroPhoto(element?: HTMLElement | null) {
  const card: HeroCard | null =
    element ??
    document.currentScript?.closest<HTMLElement>('[data-hero-card]') ??
    null;
  const photo = card?.querySelector<HTMLElement>('[data-hero-photo]');
  const text = card?.querySelector<HTMLElement>('[data-hero-text]');
  const screen = card?.querySelector<HTMLElement>('[data-hero-screen]');
  if (!card || !photo || !text || !screen) return undefined;
  card.stopPlacingHeroPhoto?.();
  // Only the inline script calls it without a card: this is a full page load
  if (!element) card.placedOnPageLoad = true;

  const offset = (node: HTMLElement) => {
    let left = 0;
    let top = 0;
    for (
      let parent: HTMLElement | null = node;
      parent && parent !== card;
      parent = parent.offsetParent as HTMLElement | null
    ) {
      left += parent.offsetLeft;
      top += parent.offsetTop;
    }
    return { left, top };
  };
  const measure = () => {
    const right = Math.max(
      ...Array.from(
        text.querySelectorAll<HTMLElement>('[data-hero-measure]'),
        (node) => offset(node).left + node.offsetWidth
      )
    );
    const height = card.offsetHeight;
    card.parentElement?.style.setProperty('--hero-h', `${height}px`);
    photo.toggleAttribute('data-tall', height > screen.offsetHeight + 1);
    photo.style.setProperty('--text-right', `${right}px`);
    photo.style.setProperty('--text-top', `${offset(text).top}px`);
  };
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(card);
  observer.observe(text);
  void document.fonts?.ready.then(measure);

  const image = photo.querySelector('img');
  if (image && !image.complete) {
    photo.dataset.sharp = 'loading';
    const done = () => {
      photo.dataset.sharp = 'loaded';
    };
    image.addEventListener('load', done, { once: true });
    image.addEventListener('error', done, { once: true });
  }

  const stop = () => {
    observer.disconnect();
    if (card.stopPlacingHeroPhoto === stop) delete card.stopPlacingHeroPhoto;
  };
  card.stopPlacingHeroPhoto = stop;
  return stop;
}

/** The hero card, with what placeHeroPhoto keeps on it. */
export type HeroCard = HTMLElement & {
  stopPlacingHeroPhoto?: () => void;
  placedOnPageLoad?: boolean;
};
