// Copies the logo files the site needs from @rufusmai/design-system:
// - src/components/site/logoPaths.ts: the path data of logo.svg and icon.svg,
//   for the inline <Logo> and the generated images
// - src/app/icon.svg and src/app/favicon.ico: the favicons, which Next.js
//   only picks up from the app directory
//
// Run it after moving to a new design system version:
//   yarn design-system:sync
// and check that the copies are current (exits with 1 if not):
//   yarn design-system:check

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import prettier from 'prettier';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fromPackage = (file) =>
  fileURLToPath(import.meta.resolve(`@rufusmai/design-system/${file}`));

const tokens = JSON.parse(await readFile(fromPackage('tokens.json'), 'utf8'));
const wing = tokens.color.tokens.find((token) => token.name === 'brand-wing')
  .value.light;

/** The viewBox and the paths of an exported logo SVG. */
async function readLogo(file) {
  const svg = await readFile(fromPackage(`logos/${file}`), 'utf8');
  const viewBox = svg.match(/<svg[^>]*\sviewBox="([^"]+)"/)[1];
  const paths = [...svg.matchAll(/<path\s([^>]*?)\/?>/g)].map(([, attrs]) => {
    const attr = (name) => attrs.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
    return {
      role: attr('fill') === wing ? 'wing' : 'ink',
      evenOdd: attr('fill-rule') === 'evenodd',
      d: attr('d'),
    };
  });
  return { viewBox, paths };
}

const pathList = (paths) =>
  paths
    .map(
      ({ role, evenOdd, d }) =>
        `{ role: '${role}', ${evenOdd ? 'evenOdd: true, ' : ''}d: '${d}' },`
    )
    .join('\n');

async function logoPathsSource() {
  const icon = await readLogo('icon.svg');
  const logo = await readLogo('logo.svg');
  const source = `// Generated from @rufusmai/design-system/logos/{logo,icon}.svg by
// scripts/sync-design-system.mjs — do not edit by hand.

export interface LogoPath {
  d: string;
  role: 'ink' | 'wing';
  evenOdd?: boolean;
}

export const iconViewBox = '${icon.viewBox}';

export const iconPaths: LogoPath[] = [
${pathList(icon.paths)}
];

export const logoViewBox = '${logo.viewBox}';

export const logoPaths: LogoPath[] = [
${pathList(logo.paths)}
];
`;
  const target = path.join(root, 'src/components/site/logoPaths.ts');
  const options = await prettier.resolveConfig(target);
  return prettier.format(source, { ...options, filepath: target });
}

const files = [
  { target: 'src/components/site/logoPaths.ts', content: logoPathsSource },
  {
    target: 'src/app/icon.svg',
    content: () => readFile(fromPackage('logos/favicon.svg')),
  },
  {
    target: 'src/app/favicon.ico',
    content: () => readFile(fromPackage('logos/favicon.ico')),
  },
];

const check = process.argv.includes('--check');
const stale = [];

for (const { target, content } of files) {
  const file = path.join(root, target);
  const next = Buffer.from(await content());
  const current = await readFile(file).catch(() => null);
  if (current?.equals(next)) continue;
  stale.push(target);
  if (!check) await writeFile(file, next);
}

const version = JSON.parse(
  await readFile(fromPackage('package.json'), 'utf8')
).version;

if (check && stale.length > 0) {
  console.error(
    `Out of date with @rufusmai/design-system ${version}: ${stale.join(', ')}. Run yarn design-system:sync.`
  );
  process.exit(1);
}

console.log(
  stale.length > 0
    ? `Updated from @rufusmai/design-system ${version}: ${stale.join(', ')}`
    : `Up to date with @rufusmai/design-system ${version}`
);
