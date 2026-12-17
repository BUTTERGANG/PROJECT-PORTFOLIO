// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static build → dist/, served by server/server.mjs on the Replit Autoscale
// deployment that backs the custom domain. `site` MUST be the canonical public
// origin, not the internal *.replit.app host: canonical tags, og:url and the
// sitemap are all generated from it, and a dead host there means every shared
// link and every sitemap entry points at a 404.
export default defineConfig({
  site: 'https://alexbutterfield.com',
  output: 'static',
  integrations: [sitemap()],
  build: { format: 'directory' },
  // Astro 7's HTML compression drops the line break between text and a tag
  // ("tool in\n<a>" became "tool in<a>"), gluing words together site-wide.
  compressHTML: false,
  // Replit's preview proxies through a per-workspace *.worf.replit.dev host that
  // changes per Repl/fork — the dev server's host check rejects it by default.
  server: { allowedHosts: true },
});
