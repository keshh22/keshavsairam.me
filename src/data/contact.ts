// ─────────────────────────────────────────────────────────────
// How recruiters can reach you. Order = display order.
// A channel with an empty `url` is hidden everywhere until you fill it in.
//   placement: 'contact' = Contact section · 'hero' = hero buttons · 'footer' = footer only
// ─────────────────────────────────────────────────────────────

export type Channel = {
  id: string;
  label: string;
  url: string;
  handle: string; // what's shown next to the label
  purpose: string; // tells a recruiter when to use this channel
  primary?: boolean;
  placement: Array<'contact' | 'hero' | 'footer'>;
};

export const channels: Channel[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kesh22/',
    handle: 'in/kesh22',
    purpose: 'Messages and InMail, where most recruiters reach out first',
    primary: true,
    placement: ['contact', 'hero'],
  },
  {
    id: 'calendar',
    label: 'Book a call',
    url: 'https://calendly.com/kesh22',
    handle: '15-minute intro',
    purpose: 'Pick a time that works, with no back-and-forth',
    primary: true,
    placement: ['contact', 'hero'],
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/keshh22',
    handle: 'keshh22',
    purpose: 'Code for the projects on this site',
    placement: ['contact', 'hero'],
  },
  {
    id: 'scholar',
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=DJl9gkIAAAAJ',
    handle: 'Publications',
    purpose: 'Papers and citations, for research and applied-science roles',
    placement: ['contact'],
  },
  {
    id: 'handshake',
    label: 'Handshake',
    // Handshake profiles aren't public links. Once your UMass Handshake profile is live (Fall 2027),
    // set url to 'https://app.joinhandshake.com/' so employers know to find you there.
    url: '',
    handle: 'UMass Amherst',
    purpose: 'Campus recruiting at UMass Amherst',
    placement: ['contact'],
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/whoiskesh/',
    handle: 'whoiskesh',
    purpose: 'Personal',
    placement: ['footer'],
  },
];

export const activeChannels = channels.filter((c) => c.url);
export const channelsFor = (place: Channel['placement'][number]) => activeChannels.filter((c) => c.placement.includes(place));
export const channel = (id: string) => activeChannels.find((c) => c.id === id);
