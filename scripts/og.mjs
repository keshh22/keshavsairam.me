// Generates public/og.png (the link-preview image) from src/data/site.ts values.
// Run with: npm run og
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = readFileSync(new URL('../src/data/site.ts', import.meta.url), 'utf8');
const pick = (k) => src.match(new RegExp(`${k}: '([^']+)'`))?.[1] ?? '';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const name = pick('name'), headline = pick('headline'), status = pick('status');
const role = `${pick("role")} at ${pick("company")} · ${pick("location")}`;

const words = headline.split(' '); const lines = ['']; 
for (const w of words) { if ((lines.at(-1) + ' ' + w).trim().length > 26) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim(); }

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="g" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#f1ecfb" stroke-opacity=".05"/></pattern>
    <radialGradient id="r" cx="85%" cy="5%" r="65%"><stop offset="0" stop-color="#7c4dff" stop-opacity=".55"/><stop offset="1" stop-color="#7c4dff" stop-opacity="0"/></radialGradient><radialGradient id="r2" cx="55%" cy="0%" r="45%"><stop offset="0" stop-color="#d946ef" stop-opacity=".28"/><stop offset="1" stop-color="#d946ef" stop-opacity="0"/></radialGradient><linearGradient id="gt" x1="0" x2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset=".5" stop-color="#e879f9"/><stop offset="1" stop-color="#818cf8"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0b0912"/><rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#r)"/><rect width="1200" height="630" fill="url(#r2)"/>
  <text x="72" y="107" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#f1ecfb">${esc(name)}</text>
  <text x="${72 + name.length * 16.4 + 34}" y="106" font-family="Menlo, monospace" font-size="18" letter-spacing="1.5" fill="#8a80a3">${esc(pick('shortTitle').toUpperCase())}</text>
  <line x1="${72 + name.length * 16.4 + 17}" y1="84" x2="${72 + name.length * 16.4 + 17}" y2="112" stroke="#352a4c" stroke-width="1.5"/>
  ${lines.map((l, i) => `<text x="72" y="${250 + i * 82}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-2" fill="url(#gt)">${esc(l)}</text>`).join('')}
  <text x="72" y="${250 + lines.length * 82 + 22}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="27" fill="#bfb5d6">${esc(role)}</text>
  <rect x="72" y="530" width="${status.length * 11.4 + 60}" height="46" rx="23" fill="#151121" stroke="#352a4c"/>
  <circle cx="98" cy="553" r="6" fill="#b49cff"/>
  <text x="116" y="561" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" fill="#f1ecfb">${esc(status)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/og.png', import.meta.url)));
console.log('wrote public/og.png');
