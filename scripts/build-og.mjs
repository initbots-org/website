/**
 * Generates the Open Graph card into `public/og/`.
 *
 * The card is composed as an SVG from the same geometry and tokens the site
 * uses, then rasterised with sharp — social platforms will not render SVG, so
 * a PNG has to exist on disk. Committing the output keeps the build itself
 * free of an image step.
 *
 *   bun run og
 */
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('../public/og/', import.meta.url));

const GROUND = '#0E1217';
const RULE = '#1E2630';
const INK = '#DDE2E8';
const INK_STRONG = '#F2F5F8';
const INK_MUTED = '#96A1AF';
const ACCENT = '#43B494';

const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${GROUND}"/>

  <!-- The hairline frame is the landing page's own structural device. -->
  <line x1="80" y1="150" x2="1120" y2="150" stroke="${RULE}" stroke-width="1"/>
  <line x1="80" y1="474" x2="1120" y2="474" stroke="${RULE}" stroke-width="1"/>

  <!-- Mark, at the geometry in src/assets/initbots-mark.svg. -->
  <g transform="translate(80 68) scale(0.75)">
    <g fill="none" stroke="${INK_STRONG}" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17.25 35.7V62.5C17.25 70.5 28.75 70.5 28.75 78.5V88.5L43.75 77.2H62.75A20 20 0 0 0 82.75 57.2V35.2A20 20 0 0 0 62.75 15.2H45.25"/>
      <path d="M38.15 43.5V49"/>
      <path d="M61.85 43.5V49"/>
    </g>
    <circle cx="27.75" cy="15" r="6.6" fill="${ACCENT}"/>
  </g>

  <!-- Wordmark, at the geometry in src/assets/initbots-wordmark-dark.svg. -->
  <g transform="translate(184 82) scale(0.29)">
    <g fill="none" stroke="${INK_STRONG}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13 56V129"/>
      <path d="M69 56V129"/>
      <path d="M69 88A32.5 32.5 0 0 1 134 88V129"/>
      <path d="M189 56V129"/>
      <path d="M254.5 32.5V107A21.5 21.5 0 0 0 276 128.5H288"/>
    </g>
    <path d="M238 55H283" fill="none" stroke="${INK_STRONG}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="13" cy="13" r="13.75" fill="${INK_STRONG}"/>
    <circle cx="189" cy="13" r="13.75" fill="${INK_STRONG}"/>
    <g fill="none" stroke="${ACCENT}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round">
      <path d="M333 11.5V129"/>
      <circle cx="370.5" cy="92.5" r="37"/>
      <circle cx="493" cy="92.5" r="37.4"/>
      <path d="M588.5 32.5V107A21.5 21.5 0 0 0 610 128.5H622"/>
      <path d="M707.5 59.5C707.5 57.3 697.8 55.5 686 55.5C672.5 55.5 661.5 63.6 661.5 73.5C661.5 85.5 673.5 88.7 685 92C698.4 95.9 711 100 711 112C711 123 702 129.5 684 129.5C670.5 129.5 659.5 127.3 659.5 124.5"/>
    </g>
    <path d="M572 55H617" fill="none" stroke="${ACCENT}" stroke-width="18" stroke-linecap="round"/>
  </g>

  <text x="80" y="255" fill="${INK_STRONG}" font-family="IBM Plex Mono, monospace"
        font-size="66" font-weight="500" letter-spacing="-2">Simplifying the process</text>
  <text x="80" y="330" fill="${INK_STRONG}" font-family="IBM Plex Mono, monospace"
        font-size="66" font-weight="500" letter-spacing="-2">of building chatbots.</text>

  <text x="80" y="405" fill="${INK}" font-family="IBM Plex Serif, Georgia, serif" font-size="26">
    An opinionated Python framework for creating and operating chatbot backends.
  </text>

  <text x="80" y="540" fill="${ACCENT}" font-family="IBM Plex Mono, monospace" font-size="26">$</text>
  <text x="106" y="540" fill="${INK_STRONG}" font-family="IBM Plex Mono, monospace" font-size="26">uv add initbots</text>
  <text x="1120" y="540" fill="${INK_MUTED}" font-family="IBM Plex Mono, monospace" font-size="22"
        text-anchor="end">Apache 2.0</text>
</svg>`;

await mkdir(OUT, { recursive: true });
await sharp(Buffer.from(card)).png({ compressionLevel: 9 }).toFile(`${OUT}initbots.png`);

console.log(`Wrote ${OUT}initbots.png (1200x630)`);
