// Builds the backdrop of the home hero from the extended hero photo
// (src/assets/hero/rufus-hero-extended.webp and hero-extended.json, written by
// `yarn hero:extend --pick`). Rufus stands in the middle of the space beside
// the hero text; on both sides the landscape continues and grows softer:
// - hero-backdrop.webp: the photo with the landscape around it, as far as it
//   shows sharp, and the sky above it.
// - hero-backdrop-blur-{sm,md,lg}.webp: wider cuts in three blur steps for the
//   long fade from sharp to soft. They are blurred here and not with a CSS
//   filter, so the hero stays smooth while it shrinks on scroll. Where a cut
//   reaches past the extended image, the landscape beside the photo on that
//   side is mirrored on outwards.
// - hero-photo.json: the photo's aspect ratio, how far each cut reaches past
//   the photo (in photo widths) and the landscape above it (in photo
//   heights), the sky colour (the mean of the top rows), which fills the
//   hero above the backdrop, and a tiny copy of the softest cut as a data
//   URL, inlined as its placeholder.
//
// Run it after picking an extension:
//   yarn hero:assets

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/assets/hero');

/**
 * How far each cut reaches past the photo on both sides, in photo widths: a
 * little past where the masks in HeroPhoto fade it out (sharp at 0.55, sm at
 * 0.79, md at 1.07). The softest one fills the rest of the widest screens.
 * Blurred cuts are saved at a fixed height, with sigma as a fraction of the
 * photo height.
 */
const CUTS = {
  sharp: { reach: 0.6 },
  sm: { reach: 0.9, height: 768, sigma: 0.0064 },
  md: { reach: 1.2, height: 540, sigma: 0.019 },
  lg: { reach: 4, height: 384, sigma: 0.043 },
};

/** Height of the inlined placeholder, a tiny copy of the softest cut. */
const PLACEHOLDER_HEIGHT = 40;

const info = JSON.parse(
  await readFile(path.join(dir, 'hero-extended.json'), 'utf8')
);
const extended = await sharp(path.join(dir, 'rufus-hero-extended.webp'))
  .png()
  .toBuffer();
const { width, height, photo } = info;
const sides = Object.fromEntries(
  Object.entries(CUTS).map(([name, cut]) => [
    name,
    Math.round(cut.reach * photo.width),
  ])
);
const wide = await widen(Math.max(...Object.values(sides)));

const reach = {};
let placeholder = '';
for (const [name, cut] of Object.entries(CUTS)) {
  const side = sides[name];
  reach[name] = Number((side / photo.width).toFixed(5));
  let image = await sharp(wide.image)
    .extract({
      left: wide.photoLeft - side,
      top: 0,
      width: photo.width + 2 * side,
      height,
    })
    .png()
    .toBuffer();
  let target = path.join(dir, `hero-backdrop-blur-${name}.webp`);

  if (name === 'sharp') {
    target = path.join(dir, 'hero-backdrop.webp');
  } else {
    const scale = Math.min(1, cut.height / height);
    image = await sharp(image)
      .resize({ height: Math.round(height * scale) })
      .png()
      .toBuffer();
    image = await blur(image, cut.sigma * photo.height * scale);
  }
  await sharp(image)
    // The sharp cut stays near-lossless: next/image encodes it again (AVIF or
    // WebP) for each screen. The blurred cuts are served as they are.
    .webp({ quality: name === 'sharp' ? 88 : 75, effort: 6 })
    .toFile(target);

  if (name === 'lg') {
    // Tiny enough to inline in the page, so the hero has its colours before
    // any image has loaded
    const tiny = await sharp(image)
      .resize({ height: PLACEHOLDER_HEIGHT })
      .webp({ quality: 60, effort: 6 })
      .toBuffer();
    placeholder = `data:image/webp;base64,${tiny.toString('base64')}`;
  }
}

// stats() reads the input, not the pipeline, so cut the top rows out first
const topRows = await sharp(extended)
  .extract({
    left: 0,
    top: 0,
    width,
    height: Math.max(1, Math.round(height * 0.02)),
  })
  .png()
  .toBuffer();
const { channels } = await sharp(topRows).stats();
const sky = `#${channels
  .slice(0, 3)
  .map(({ mean }) => Math.round(mean).toString(16).padStart(2, '0'))
  .join('')}`;

await writeFile(
  path.join(dir, 'hero-photo.json'),
  `${JSON.stringify(
    {
      aspect: Number((photo.width / photo.height).toFixed(5)),
      top: Number((photo.top / photo.height).toFixed(5)),
      reach,
      sky,
      placeholder,
    },
    null,
    2
  )}\n`
);

console.log(
  `Built the hero backdrop from a ${width}×${height} extension, sky ${sky}`
);

/**
 * The extended image, widened so it reaches `side` px past the photo on both
 * sides. Only the landscape beside the photo is mirrored outwards, never the
 * photo itself, so no second Rufus appears.
 */
async function widen(side) {
  const right = photo.left + photo.width;
  const band = (from, to) =>
    sharp(extended)
      .extract({ left: from, top: 0, width: to - from, height })
      .png()
      .toBuffer();
  const padLeft = Math.max(0, side - photo.left);
  const padRight = Math.max(0, side - (width - right));
  const left = await sharp(await band(0, photo.left))
    .extend({ left: padLeft, extendWith: 'mirror' })
    .png()
    .toBuffer();
  const rightBand = await sharp(await band(right, width))
    .extend({ right: padRight, extendWith: 'mirror' })
    .png()
    .toBuffer();
  const image = await sharp({
    create: {
      width: padLeft + width + padRight,
      height,
      channels: 3,
      background: '#000',
    },
  })
    .composite([
      { input: left, left: 0, top: 0 },
      {
        input: await band(photo.left, right),
        left: padLeft + photo.left,
        top: 0,
      },
      { input: rightBand, left: padLeft + right, top: 0 },
    ])
    .png()
    .toBuffer();
  return { image, photoLeft: padLeft + photo.left };
}

/** A Gaussian blur that doesn't pull in a dark edge: mirrored padding first. */
async function blur(image, sigma) {
  const { width: imageWidth, height: imageHeight } =
    await sharp(image).metadata();
  const pad = Math.ceil(sigma * 3);
  const padded = await sharp(image)
    .extend({
      top: pad,
      bottom: pad,
      left: pad,
      right: pad,
      extendWith: 'mirror',
    })
    .png()
    .toBuffer();
  const blurred = await sharp(padded).blur(sigma).png().toBuffer();
  return sharp(blurred)
    .extract({ left: pad, top: pad, width: imageWidth, height: imageHeight })
    .png()
    .toBuffer();
}
