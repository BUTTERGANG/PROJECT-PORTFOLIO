// Production server for alexbutterfield.com: serves the static Astro build
// (dist/) and one API route, POST /api/contact, which emails inquiries through
// AgentMail. Zero dependencies (Node 22+ for global fetch).
//
//   AGENTMAIL_KEY       required for /api/contact (Replit secret)
//   AGENTMAIL_INBOX_ID  optional; the AgentMail inbox to send from. If unset,
//                       the first active inbox on the account is used.
//   CONTACT_TO          optional; where inquiries go (default alex@alexbutterfield.com)
//   PORT                optional; default 5000 (mapped to :80 in .replit)
//
// Per inquiry it sends two emails:
//   1. the inquiry → CONTACT_TO, with reply_to = the visitor, so "Reply" just works
//   2. an auto-reply → the visitor ("thanks for reaching out…")
//
// The auto-reply goes to an address a stranger typed in, so it echoes nothing
// they wrote except a sanitized first name. Otherwise the form becomes a
// relay for spam text to arbitrary inboxes. It's also capped per address and per IP.

import http from 'node:http';
import { promises as fs, createReadStream } from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = Number(process.env.PORT) || 5000;
const CONTACT_TO = process.env.CONTACT_TO || 'alex@alexbutterfield.com';
const AGENTMAIL_API = process.env.AGENTMAIL_API || 'https://api.agentmail.to/v0';

const TOPICS = ['Hiring / a role', 'Photo or video shoot', 'A project or collab', 'Just saying hi'];

// ── Static files ──────────────────────────────────────────────────────────
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.webm': 'video/webm', '.mp4': 'video/mp4',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};

async function resolveFile(urlPath) {
  let p;
  try { p = decodeURIComponent(urlPath); } catch { return null; }
  const full = path.resolve(ROOT, '.' + p);
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) return null; // traversal
  for (const cand of [full, path.join(full, 'index.html')]) {
    try { if ((await fs.stat(cand)).isFile()) return cand; } catch {}
  }
  return null;
}

async function serveStatic(req, res, url) {
  // /contact → /contact/ (Astro's directory format), like a static host does.
  if (!path.extname(url.pathname) && !url.pathname.endsWith('/')) {
    const file = await resolveFile(url.pathname + '/');
    if (file) { res.writeHead(301, { Location: url.pathname + '/' + url.search }); return res.end(); }
  }
  let file = await resolveFile(url.pathname);
  let status = 200;
  if (!file) { file = await resolveFile('/404.html'); status = 404; }
  if (!file) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
  const ext = path.extname(file);
  const headers = {
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400',
    'X-Content-Type-Options': 'nosniff',
  };
  if (COMPRESSIBLE.has(ext)) {
    headers.Vary = 'Accept-Encoding';
    const enc = pickEncoding(req.headers['accept-encoding']);
    if (enc) {
      const body = await compressed(file, enc);
      res.writeHead(status, { ...headers, 'Content-Encoding': enc, 'Content-Length': body.length });
      return res.end(req.method === 'HEAD' ? undefined : body);
    }
  }
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).pipe(res);
}

// ── Compression ───────────────────────────────────────────────────────────
// dist/ doesn't change while the server runs, so each text file is compressed
// once (max quality) and kept in memory. Images, video and fonts are already
// compressed and are streamed as-is.
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.mjs', '.json', '.xml', '.txt', '.svg']);
const zipCache = new Map();

// Honors q-values, so "br;q=0" means no brotli.
function pickEncoding(accept = '') {
  const q = {};
  for (const part of String(accept).toLowerCase().split(',')) {
    const [name, ...params] = part.split(';').map((s) => s.trim());
    const qp = params.find((p) => p.startsWith('q='));
    q[name] = qp ? Number(qp.slice(2)) : 1;
  }
  return q.br > 0 ? 'br' : q.gzip > 0 ? 'gzip' : null;
}

async function compressed(file, enc) {
  const key = enc + ':' + file;
  if (!zipCache.has(key)) {
    const raw = await fs.readFile(file);
    zipCache.set(key, enc === 'br'
      ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } })
      : zlib.gzipSync(raw, { level: 9 }));
  }
  return zipCache.get(key);
}

// ── Rate limits (in memory, best effort: resets on restart, per instance) ──
const hits = new Map();
function limited(key, max, windowMs) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return true; }
  arr.push(now); hits.set(key, arr);
  return false;
}

const HOUR = 3_600_000, DAY = 86_400_000;
// Overall cap on accepted inquiries across all senders, so rotating IPs can't
// flood the inbox or turn the auto-reply into a mailer.
const GLOBAL_PER_HOUR = 30, GLOBAL_PER_DAY = 100;

// The client IP for the per-IP limit. Our proxy appends the address it saw to
// X-Forwarded-For, so only the rightmost entry is trustworthy; anything to its
// left was sent by the client and can be forged.
function clientIp(req) {
  const xff = String(req.headers['x-forwarded-for'] || '').split(',').map((s) => s.trim()).filter(Boolean);
  return xff.at(-1) || req.socket.remoteAddress || '';
}
setInterval(() => { // keep the map from growing forever
  const now = Date.now();
  for (const [k, arr] of hits) if (!arr.some((t) => now - t < 86_400_000)) hits.delete(k);
}, 3_600_000).unref();

// ── AgentMail ─────────────────────────────────────────────────────────────
let inboxId = process.env.AGENTMAIL_INBOX_ID || null;

async function agentmail(method, p, body) {
  const r = await fetch(AGENTMAIL_API + p, {
    method,
    headers: { Authorization: `Bearer ${process.env.AGENTMAIL_KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15_000),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`AgentMail ${method} ${p} → ${r.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

async function getInbox() {
  if (inboxId) return inboxId;
  const { inboxes = [] } = await agentmail('GET', '/inboxes');
  const inbox = inboxes.find((i) => !i.status || i.status === 'active');
  if (!inbox) throw new Error('No active AgentMail inbox on this account');
  inboxId = inbox.inbox_id;
  console.log(`[contact] sending from AgentMail inbox ${inbox.email} (${inboxId})`);
  return inboxId;
}

const send = async (msg) => agentmail('POST', `/inboxes/${encodeURIComponent(await getInbox())}/messages/send`, msg);

// ── /api/contact ──────────────────────────────────────────────────────────
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
// One plain word for "Hi <name>", or nothing. Never echo arbitrary text out.
const safeFirstName = (name) => {
  const first = name.split(/\s+/)[0] || '';
  return /^[\p{L}][\p{L}'’-]{0,29}$/u.test(first) ? first : '';
};

async function readBody(req, limit = 32_768) {
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > limit) throw Object.assign(new Error('too large'), { status: 413 }); chunks.push(c); }
  const raw = Buffer.concat(chunks).toString('utf8');
  const type = req.headers['content-type'] || '';
  if (type.includes('application/json')) return JSON.parse(raw || '{}');
  return Object.fromEntries(new URLSearchParams(raw));
}

async function handleContact(req, res) {
  const wantsJson = (req.headers.accept || '').includes('application/json');
  const reply = (status, body) => {
    if (wantsJson) { res.writeHead(status, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(body)); }
    // No-JS form post: bounce back to the page with a status flag.
    res.writeHead(303, { Location: body.success ? '/contact/?sent=1' : '/contact/?error=1' });
    res.end();
  };

  let data;
  try { data = await readBody(req); } catch (e) { return reply(e.status || 400, { success: false, message: 'Bad request.' }); }

  const ip = clientIp(req);
  const name = clean(data.name, 120);
  const email = clean(data.email, 200).toLowerCase();
  const message = clean(data.message, 5000);
  const topic = TOPICS.includes(data.topic) ? data.topic : TOPICS[3];

  if (data.botcheck) return reply(200, { success: true }); // honeypot: bots see success
  if (!name || !message || !EMAIL_RE.test(email)) {
    return reply(400, { success: false, message: 'Please fill in your name, a valid email, and a message.' });
  }
  if (limited('ip:' + ip, 5, HOUR)) {
    return reply(429, { success: false, message: 'Too many messages from this connection. Please try again later or email me directly.' });
  }
  if (limited('all:hour', GLOBAL_PER_HOUR, HOUR) || limited('all:day', GLOBAL_PER_DAY, DAY)) {
    console.warn('[contact] global cap reached');
    return reply(429, { success: false, message: 'The form is getting a lot of messages right now. Please email me directly.' });
  }
  if (!process.env.AGENTMAIL_KEY) {
    console.error('[contact] AGENTMAIL_KEY is not set');
    return reply(503, { success: false, message: 'The form isn’t configured yet.' });
  }

  // 1. The inquiry to Alex. This is the one that must succeed.
  try {
    await send({
      to: CONTACT_TO,
      reply_to: email,
      subject: `New message from alexbutterfield.com: ${topic} (${name})`,
      text: `${message}\n\n—\nFrom: ${name} <${email}>\nAbout: ${topic}\nSent via the contact form on alexbutterfield.com. Reply to this email to answer them directly.`,
      labels: ['contact-form'],
    });
  } catch (e) {
    console.error('[contact] inquiry send failed:', e.message);
    return reply(502, { success: false, message: 'Sending failed on my end.' });
  }

  // 2. The auto-reply to the visitor. Best effort: never fails the request,
  //    at most one per address per day.
  if (!limited('to:' + email, 1, DAY)) {
    const first = safeFirstName(name);
    send({
      to: email,
      reply_to: CONTACT_TO,
      subject: 'Thanks for reaching out',
      text:
        `Hi${first ? ' ' + first : ' there'},\n\n` +
        `Thanks for reaching out through alexbutterfield.com. I got your message and will get back to you shortly.\n\n` +
        `If anything else comes up in the meantime, just reply to this email.\n\n` +
        `— Alex Butterfield\nhttps://alexbutterfield.com`,
      labels: ['contact-autoreply'],
    }).catch((e) => console.error('[contact] auto-reply failed:', e.message));
  }

  return reply(200, { success: true });
}

// ── Server ────────────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/contact') {
      if (req.method !== 'POST') { res.writeHead(405, { Allow: 'POST' }); return res.end(); }
      return await handleContact(req, res);
    }
    if (url.pathname === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
    return await serveStatic(req, res, url);
  } catch (e) {
    console.error('[server]', e);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Server error');
  }
});

server.listen(PORT, '0.0.0.0', () => console.log(`[server] serving ${ROOT} on :${PORT}`));
