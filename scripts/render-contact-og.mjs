// Rebuild the website OG layout using the existing illustration/header and
// the actual phone from the same business data used by the site's call buttons.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import jpeg from 'jpeg-js';

const phone = readFileSync('constants.tsx', 'utf8').match(/phones:\s*\["([^"]+)"/)?.[1];
if (!phone || !/^\(41\) \d{5}-\d{4}$/.test(phone)) throw new Error('Invalid primary business phone');
const template = readFileSync('public/assets/img/blog/divisoria-eucatex-com-porta-e-visor.svg', 'utf8');
const logo = template.match(/<image href="(data:image\/png;base64,[^"]+)" x="40"/)?.[1];
if (!logo) throw new Error('Missing original brand asset');
const blog = 'dist/assets/img/blog';
const files = ['dist/og-decorart.jpg', ...readdirSync(blog).filter(name => name.endsWith('-og.jpg')).map(name => join(blog, name))];
if (files.length !== 15) throw new Error('Unexpected OG image inventory');

for (const path of files) {
  // Reuse the old artwork only as the upper visual; the previous footer
  // is clipped away entirely, then a fresh vector contact footer is composed.
  const artwork = 'data:image/jpeg;base64,' + readFileSync(path).toString('base64');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs><clipPath id="art"><rect x="0" y="0" width="1200" height="526"/></clipPath></defs>
    <rect width="1200" height="630" fill="#111827"/>
    <image href="${artwork}" width="1200" height="630" clip-path="url(#art)"/>
    <rect y="526" width="1200" height="104" fill="#111827"/>
    <image href="${logo}" x="40" y="541" width="177" height="64"/>
    <line x1="223" y1="536" x2="223" y2="613" stroke="#9C7C13" stroke-width="2"/>
    <text x="246" y="567" fill="#E8C766" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" font-weight="bold">${phone}</text>
    <text x="246" y="597" fill="#FFFFFF" font-family="DejaVu Sans, Arial, sans-serif" font-size="20">Av. Dr. Gastão Vidigal, 2950 – Capão Raso, Curitiba/PR</text>
  </svg>`;
  const rendered = new Resvg(svg).render();
  writeFileSync(path, jpeg.encode({data: rendered.pixels, width: rendered.width, height: rendered.height}, 90).data);
  console.log('Updated contact OG:', path);
}
