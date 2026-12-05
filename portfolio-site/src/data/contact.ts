// Contact settings in one place. alexbutterfield.com is the landing place, so
// every contact path ends here, never at a separate studio site (see
// FINDINGS.md).

export const CONTACT_EMAIL = 'alex@alexbutterfield.com';

/**
 * The contact form posts here. It's handled by server/server.mjs, which emails
 * the inquiry to CONTACT_EMAIL and sends the visitor an auto-reply, both
 * through AgentMail (AGENTMAIL_KEY secret). Only the production server (`npm
 * run serve`) has this route; under `astro dev` the form shows its error
 * state with the direct email address.
 */
export const CONTACT_ENDPOINT = '/api/contact';

/**
 * Reasons someone gets in touch. `?topic=<key>` on /contact/ preselects one.
 * Keep the labels in sync with TOPICS in server/server.mjs.
 */
export const TOPICS = [
  { key: 'hiring',  label: 'Hiring / a role' },
  { key: 'shoot',   label: 'Photo or video shoot' },
  { key: 'project', label: 'A project or collab' },
  { key: 'hello',   label: 'Just saying hi' },
] as const;
