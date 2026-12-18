// The 4 narrative pillars — the arc the site reads top-to-bottom.
// Nav order = this order (Live → Software → Business → Next), never alphabetical.

import type { PillarKey } from './clusters';

export interface Pillar {
  key: PillarKey;
  num: number;
  slug: string;
  label: string;
  tagline: string;      // the "quote" that defines the pillar
  teaser: string;       // homepage 2–3 line teaser
  order: number;
}

export const PILLARS: Pillar[] = [
  {
    key: 'live',
    num: 1,
    slug: '/live-execution/',
    label: 'Live Execution',
    tagline: 'Performs under pressure, in real time, with people watching.',
    teaser:
      '160+ weddings and events as a DJ/MC, 1,100+ hours live — 90%+ NPS, Rookie of the Year, #1 DJ Q3 2025. Built on a decade of operations at scale: Amazon logistics, multi-event coordination. Zero do-overs, every time.',
    order: 1,
  },
  {
    key: 'builder',
    num: 2,
    slug: '/builder/',
    label: 'Software',
    tagline: 'Builds the tool nobody else was going to build for him.',
    teaser:
      'Self-taught, all of it shipped — a competition simulator on 7,000 records, Vision-AI PWAs that read contracts off a photo, resilient data pipelines with real-browser automation, a real-money trading bot with a risk manager. Grouped by the life that spawned each one.',
    order: 2,
  },
  {
    key: 'business',
    num: 3,
    slug: '/business/',
    label: 'Business Growth',
    tagline: 'Turned a favor-based side hustle into a real commercial operation.',
    teaser:
      'LA Media: photo/video moving into B2B commercial, with tiered packages, a cold-outreach engine fed by a 25,000-business dataset, and an 8-tab operating system underneath it.',
    order: 3,
  },
  {
    key: 'next',
    num: 4,
    slug: '/next-chapter/',
    label: 'Where It’s Heading',
    tagline: 'Same builder instinct, aimed at a technical seat.',
    teaser:
      'Software/technical roles where building is the job, not something squeezed in around one. The proof: I built my own AI-ranked job-hunting dashboard to run this exact search.',
    order: 4,
  },
];

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five'];
/** Pillars read as chapters of one story: "Chapter two", not "Pillar 02". */
export const chapterWord = (n: number) => WORDS[n] ?? String(n);

export const pillarBySlug = (slug: string) => PILLARS.find((p) => p.slug === slug);
export const pillarByKey = (key: PillarKey) => PILLARS.find((p) => p.key === key);
