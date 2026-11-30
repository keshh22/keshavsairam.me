// Generates public/og.png (the link-preview image) from src/data/site.ts values.
// Run with: npm run og
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = readFileSync(new URL('../src/data/site.ts', import.meta.url), 'utf8');
const pick = (k) => src.match(new RegExp(`${k}: '([^']+)'`))?.[1] ?? '';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const name = pick('name'), headline = pick('headline'), role = `${pick('role')}, ${pick('company')}`, place = pick('location');

const words = headline.split(' '); const lines = [''];
for (const w of words) { if ((lines.at(-1) + ' ' + w).trim().length > 30) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim(); }
const font = 'Helvetica Neue, Helvetica, Arial, sans-serif';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fbfaf8"/>
  <rect x="80" y="96" width="44" height="4" fill="#5b3fd1"/>
  <text x="80" y="176" font-family="${font}" font-size="64" font-weight="700" letter-spacing="-1.5" fill="#1a1a1d">${esc(name)}</text>
  ${lines.map((l, i) => `<text x="80" y="${252 + i * 50}" font-family="${font}" font-size="38" font-weight="500" fill="#1a1a1d">${esc(l)}</text>`).join('')}
  <line x1="80" y1="470" x2="1120" y2="470" stroke="#e6e3dd" stroke-width="2"/>
  <text x="80" y="526" font-family="${font}" font-size="26" fill="#4a4a52">${esc(role)}</text>
  <text x="80" y="564" font-family="${font}" font-size="26" fill="#7b7b84">${esc(place)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/og.png', import.meta.url)));
console.log('wrote public/og.png');
