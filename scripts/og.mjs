// Generates public/og.png (the link-preview image) from src/data/site.ts values.
// Run with: npm run og
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = readFileSync(new URL('../src/data/site.ts', import.meta.url), 'utf8');
const pick = (k) => src.match(new RegExp(`${k}: '([^']+)'`))?.[1] ?? '';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const name = pick('name'), headline = pick('headline'), status = pick('status');
const role = `${pick("role")} at ${pick("company")} · Incoming MSCS, UMass Amherst`;

const words = headline.split(' '); const lines = ['']; 
for (const w of words) { if ((lines.at(-1) + ' ' + w).trim().length > 26) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim(); }

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="g" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#eef1e7" stroke-opacity=".05"/></pattern>
    <radialGradient id="r" cx="85%" cy="5%" r="60%"><stop offset="0" stop-color="#b8f15a" stop-opacity=".22"/><stop offset="1" stop-color="#b8f15a" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0c0e0b"/><rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#r)"/>
  <text x="72" y="107" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#eef1e7">${esc(name)}</text>
  <text x="${72 + name.length * 16.4 + 34}" y="106" font-family="Menlo, monospace" font-size="18" letter-spacing="1.5" fill="#80857a">${esc(pick('shortTitle').toUpperCase())}</text>
  <line x1="${72 + name.length * 16.4 + 17}" y1="84" x2="${72 + name.length * 16.4 + 17}" y2="112" stroke="#343a2f" stroke-width="1.5"/>
  ${lines.map((l, i) => `<text x="72" y="${250 + i * 82}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="74" font-weight="700" letter-spacing="-2" fill="#eef1e7">${esc(l)}</text>`).join('')}
  <text x="72" y="${250 + lines.length * 82 + 22}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="27" fill="#b6bbab">${esc(role)}</text>
  <rect x="72" y="530" width="${status.length * 11.4 + 60}" height="46" rx="23" fill="#151913" stroke="#343a2f"/>
  <circle cx="98" cy="553" r="6" fill="#b8f15a"/>
  <text x="116" y="561" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" fill="#eef1e7">${esc(status)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/og.png', import.meta.url)));
console.log('wrote public/og.png');
