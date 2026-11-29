// Extends the hero photo (src/assets/hero/rufus-hero.jpg) into a wide
// panorama with OpenAI's image editing (gpt-image-2): the photo sits on a
// wider canvas and the model paints the landscape around it. The model
// redraws the whole picture, so only the surroundings are kept from it:
// `--pick` lays the original photo back over the chosen variant.
//
//   yarn hero:extend             sends the photo, saves variants in .hero-variants/
//   yarn hero:extend --dry-run   only writes the canvas and mask it would send
//   yarn hero:extend --pick .hero-variants/<variant>.png
//                                writes src/assets/hero/rufus-hero-extended.webp
//                                and hero-extended.json (where the photo sits);
//                                then run `yarn hero:assets`
//
// Options: --variants <n> (default 2), --quality low|medium|high (default high).
// Needs OPENAI_API_KEY in .env.local. Sending the photo hands it to OpenAI.
// After swapping in a larger original of the same photo, pick again: the
// variant, or src/assets/hero/rufus-hero-extended.webp itself (the variants
// aren't committed). Only the scale changes. A photo taller than MAX_HEIGHT
// is scaled down in place first.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const photoPath = path.join(root, 'src/assets/hero/rufus-hero.jpg');
const variantsDir = path.join(root, '.hero-variants');
const extendedPath = path.join(
  root,
  'src/assets/hero/rufus-hero-extended.webp'
);
const extendedInfoPath = path.join(root, 'src/assets/hero/hero-extended.json');

const MODEL = 'gpt-image-2';
const ENDPOINT = 'https://api.openai.com/v1/images/edits';
/** Room around the photo: sides in photo widths, top in photo heights. */
const EXTEND = { left: 2, right: 1, top: 0.5 };
/**
 * The largest canvas sent to the model. gpt-image-2 takes edges in
 * multiples of 16, up to 3840 and 3:1, but above 2560×1440 is experimental.
 */
const MAX_CANVAS = { width: 2560, height: 1440 };
/** The model may repaint this far into the photo (fraction of its width), so the edges blend. */
const BLEND = 0.015;
/** The original fades into the variant over this width (fraction of the photo width). */
const FEATHER = 0.03;
/** Below this height the photo is the small placeholder, not the original. */
const ORIGINAL_HEIGHT = 1500;
/** A taller photo is scaled down to this height in place. */
const MAX_HEIGHT = 2400;
/** gpt-image-2 prices in USD per token, from the OpenAI pricing page. */
const PRICE = { imageIn: 8e-6, imageOut: 30e-6, textIn: 5e-6 };

const PROMPT = `Extend this photograph outwards into a wide landscape panorama.
The original photo is the opaque part of the image. Keep it, and the man in the dark suit, white shirt and grey tie, exactly as he is. Do not add, remove or move people.
Fill the transparent areas so they continue the scene seamlessly: the same viewpoint high above an Alpine valley, the pale green river winding through it, the small town with red and grey roofs, wooded hills, and the snow-capped mountain range on the horizon, under the same overcast, pale blue-grey sky.
The weathered wooden railing in the foreground continues straight across the whole width at the same height, with posts at a similar spacing.
Match the lens, perspective, light, colours, haze and photographic grain of the original exactly. Photorealistic. No text, no logos, no borders, no extra people.`;

const { values: options } = parseArgs({
  options: {
    'dry-run': { type: 'boolean', default: false },
    pick: { type: 'string' },
    variants: { type: 'string', default: '2' },
    quality: { type: 'string', default: 'high' },
  },
});

let photo = await sharp(photoPath).rotate().toBuffer();
let { width: photoWidth, height: photoHeight } = await sharp(photo).metadata();
if (photoHeight > MAX_HEIGHT) {
  photo = await sharp(photo)
    .resize({ height: MAX_HEIGHT })
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
  await writeFile(photoPath, photo);
  ({ width: photoWidth, height: photoHeight } = await sharp(photo).metadata());
  console.log(`Scaled the photo down to ${photoWidth}×${photoHeight}`);
}
const layout = toLayout(photoWidth, photoHeight);

if (options.pick) {
  await compose(options.pick);
} else {
  await generate();
}

/**
 * The canvas sent to the model and where the photo sits on it. The photo's
 * bottom is the canvas bottom: the hero ends there too.
 */
function toLayout(width, height) {
  const aspect =
    ((EXTEND.left + 1 + EXTEND.right) * width) / ((EXTEND.top + 1) * height);
  if (aspect > 3 || aspect < 1 / 3) {
    throw new Error(`The canvas would be ${aspect.toFixed(2)}:1, beyond 3:1`);
  }
  const canvasHeight =
    Math.floor(Math.min(MAX_CANVAS.height, MAX_CANVAS.width / aspect) / 16) *
    16;
  const canvasWidth = Math.min(
    MAX_CANVAS.width,
    Math.round((canvasHeight * aspect) / 16) * 16
  );
  const scale = canvasHeight / ((EXTEND.top + 1) * height);
  const top = Math.round(EXTEND.top * height * scale);
  return {
    width: canvasWidth,
    height: canvasHeight,
    box: {
      left: Math.round(EXTEND.left * width * scale),
      top,
      width: Math.round(width * scale),
      height: canvasHeight - top,
    },
  };
}

/** The photo on the transparent canvas, and the mask of what to paint. */
async function toRequest() {
  const { width, height, box } = layout;
  const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
  const small = await sharp(photo)
    .resize(box.width, box.height, { fit: 'fill' })
    .png()
    .toBuffer();
  const canvas = await sharp({
    create: { width, height, channels: 4, background: transparent },
  })
    .composite([{ input: small, left: box.left, top: box.top }])
    .png()
    .toBuffer();

  // Opaque where the photo stays; transparent (to be painted) everywhere
  // else, including a thin band along the photo's left, right and top edges
  const inset = Math.round(box.width * BLEND);
  const keep = await sharp({
    create: {
      width: box.width - 2 * inset,
      height: box.height - inset,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 1 },
    },
  })
    .png()
    .toBuffer();
  const mask = await sharp({
    create: { width, height, channels: 4, background: transparent },
  })
    .composite([{ input: keep, left: box.left + inset, top: box.top + inset }])
    .png()
    .toBuffer();

  return { canvas, mask };
}

async function generate() {
  const { width, height } = layout;
  const { canvas, mask } = await toRequest();
  await mkdir(variantsDir, { recursive: true });

  if (photoHeight < ORIGINAL_HEIGHT) {
    console.warn(
      `Note: the photo is only ${photoWidth}×${photoHeight}. The extension doesn't depend on it, but the picked result does: pick again after swapping in the original.`
    );
  }

  if (options['dry-run']) {
    await writeFile(path.join(variantsDir, 'request-canvas.png'), canvas);
    await writeFile(path.join(variantsDir, 'request-mask.png'), mask);
    console.log(
      `Dry run: wrote request-canvas.png and request-mask.png (${width}×${height}, photo at ${JSON.stringify(layout.box)}) to .hero-variants/. Nothing was sent.`
    );
    return;
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    throw new Error('Set OPENAI_API_KEY in .env.local first');
  }
  const count = Number(options.variants);
  console.log(
    `Sending the photo to OpenAI (${MODEL}, ${width}×${height}, quality ${options.quality}, ${count} variant(s)) …`
  );

  // One request per variant, in parallel: each finishes sooner than one
  // request for several, which keeps it clear of HTTP timeouts
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const results = await Promise.all(
    Array.from({ length: count }, (_, index) =>
      requestVariant({ key, canvas, mask, file: `${stamp}-${index + 1}.png` })
    )
  );

  const cost = results.reduce((sum, { usage }) => sum + priceOf(usage), 0);
  console.log(
    `Saved ${results.map(({ file }) => `.hero-variants/${file}`).join(', ')}. Cost about $${cost.toFixed(2)}.`
  );
}

async function requestVariant({ key, canvas, mask, file }) {
  const form = new FormData();
  form.append('model', MODEL);
  form.append('image', new Blob([canvas], { type: 'image/png' }), 'canvas.png');
  form.append('mask', new Blob([mask], { type: 'image/png' }), 'mask.png');
  form.append('prompt', PROMPT);
  form.append('size', `${layout.width}x${layout.height}`);
  form.append('quality', options.quality);
  form.append('output_format', 'png');

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}` },
    body: form,
  });
  const body = await response.json();
  if (!response.ok) {
    throw new Error(
      `OpenAI answered ${response.status}: ${body.error?.message ?? JSON.stringify(body)}`
    );
  }
  await writeFile(
    path.join(variantsDir, file),
    Buffer.from(body.data[0].b64_json, 'base64')
  );
  return { file, usage: body.usage };
}

function priceOf(usage) {
  if (!usage) return 0;
  return (
    (usage.input_tokens_details?.image_tokens ?? 0) * PRICE.imageIn +
    (usage.input_tokens_details?.text_tokens ?? 0) * PRICE.textIn +
    (usage.output_tokens ?? 0) * PRICE.imageOut
  );
}

/**
 * Scales the variant up to the photo's resolution and lays the original back
 * on, fading out towards its left, right and top edges.
 */
async function compose(file) {
  const variant = await readFile(path.resolve(file));
  const meta = await sharp(variant).metadata();
  // Any size of the canvas will do, so the committed extended image can be
  // picked again too
  if (
    Math.abs(meta.width / meta.height - layout.width / layout.height) > 0.01
  ) {
    throw new Error(
      `${file} is ${meta.width}×${meta.height}, not the shape of ${layout.width}×${layout.height}: a variant of another photo?`
    );
  }

  const scale = photoWidth / layout.box.width;
  const width = Math.round(layout.width * scale);
  const height = Math.round(layout.height * scale);
  const left = Math.round(layout.box.left * scale);
  const top = height - photoHeight;

  // RGBA by hand: the photo's pixels with an alpha that rises from 0 at its
  // left, right and top edges to opaque over FEATHER
  const feather = Math.max(1, Math.round(photoWidth * FEATHER));
  const rgb = await sharp(photo).removeAlpha().raw().toBuffer();
  const rgba = Buffer.alloc(photoWidth * photoHeight * 4);
  for (let y = 0; y < photoHeight; y++) {
    for (let x = 0; x < photoWidth; x++) {
      const pixel = y * photoWidth + x;
      const edge = Math.min(x, photoWidth - 1 - x, y);
      rgb.copy(rgba, pixel * 4, pixel * 3, pixel * 3 + 3);
      rgba[pixel * 4 + 3] = Math.min(255, Math.round((255 * edge) / feather));
    }
  }
  const original = await sharp(rgba, {
    raw: { width: photoWidth, height: photoHeight, channels: 4 },
  })
    .png()
    .toBuffer();

  await sharp(variant)
    .resize(width, height, { kernel: 'lanczos3' })
    .composite([{ input: original, left, top }])
    // Near-lossless: every cut in the hero is made from it
    .webp({ quality: 90, effort: 6 })
    .toFile(extendedPath);

  // In px; the photo's bottom is the bottom of the extended image
  await writeFile(
    extendedInfoPath,
    `${JSON.stringify(
      {
        width,
        height,
        photo: { left, top, width: photoWidth, height: photoHeight },
      },
      null,
      2
    )}\n`
  );
  console.log(
    `Wrote ${path.relative(root, extendedPath)} (${width}×${height}) and ${path.relative(root, extendedInfoPath)}. Now run yarn hero:assets.`
  );
}
