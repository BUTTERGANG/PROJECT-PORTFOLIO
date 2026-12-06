// The three reasons people land here, and where each should go next.
// Used by the homepage "What brings you here?" picker (PathPicker.astro) and
// the "Where to next?" block at the end of every page (NextStep.astro).

export type VisitorPath = {
  key: 'hiring' | 'shoot' | 'built';
  question: string;   // how the visitor would put it
  blurb: string;
  href: string;
  cta: string;
  icon: 'briefcase' | 'camera' | 'tools';
};

export const PATHS: VisitorPath[] = [
  {
    key: 'hiring',
    question: 'Thinking of hiring me?',
    blurb: 'What I’m looking for next, and the work that shows how I think.',
    href: '/next-chapter/',
    cta: 'See why I’m a fit',
    icon: 'briefcase',
  },
  {
    key: 'shoot',
    question: 'Booking a shoot?',
    blurb: 'Weddings, portraits, sports and travel, with packages and pricing.',
    href: '/photography/',
    cta: 'See the photography',
    icon: 'camera',
  },
  {
    key: 'built',
    question: 'Curious what I’ve built?',
    blurb: 'The tools I made for my own work, each with the story of why.',
    href: '/builder/',
    cta: 'Browse the projects',
    icon: 'tools',
  },
];

// Inline stroke icons (24×24, currentColor).
export const PATH_ICONS: Record<VisitorPath['icon'], string> = {
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>',
  tools: '<path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/>',
};
