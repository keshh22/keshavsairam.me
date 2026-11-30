// Downloadable contact card (vCard) so recruiters can save you straight into their contacts or ATS.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { activeChannels } from '../data/contact';

export const GET: APIRoute = () => {
  const [first, ...rest] = site.name.split(' ');
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${rest.join(' ')};${first};;;`,
    `FN:${site.name}`,
    `TITLE:${site.role}`,
    `ORG:${site.company}`,
    `EMAIL;TYPE=INTERNET:${site.email}`,
    `URL:${site.url}`,
    ...activeChannels.filter((c) => c.placement.includes('contact')).map((c) => `X-SOCIALPROFILE;TYPE=${c.id}:${c.url}`),
    `NOTE:${site.status}`,
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': 'attachment; filename="keshav-sairam.vcf"' },
  });
};
