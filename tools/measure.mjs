// node tools/measure.mjs [runs]     needs `lighthouse` on the path and CHROME_PATH, plus a folder of variant assets
// Builds this page and the same page with one common habit added, serves each with the server, runs Lighthouse on each
// and keeps the middle run in measured.json, which the page prints.
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { createServer } from '../vendor/server/simple-server.js';

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const times = Number(process.argv[2] || 3), assets = process.env.ASSETS, only = process.env.ONLY?.split(',');
const clean = readFileSync(`${root}/public/index.html`, 'utf8');
const head = (s) => clean.replace('</head>', () => `${s}\n</head>`);
const variants = {
  clean: clean,
  fonts: head('<link rel="stylesheet" href="/fonts.css">'),
  framework: head('<script defer src="/app.js"></script>').replace('</body>', () => '<div id="motion-app"></div></body>'),
  photo: clean.replace('<section class="wall oh" data-tone="wall">', () => '<section class="wall oh rel" data-tone="wall"><img src="/photo.png" alt="" width="1600" height="900" style="position:absolute;inset:0;width:100%;height:60%;object-fit:cover;opacity:.25">'),
  grey: head('<style>main p,main small{color:#9aa7a8!important}</style>'),
};
const run = promisify(execFile);
const lighthouse = async (port, desktop) => {
  const { stdout } = await run('lighthouse', [`http://127.0.0.1:${port}/`, '--output=json', '--quiet', '--chrome-flags=--headless=new --no-sandbox --disable-gpu', ...(desktop ? ['--preset=desktop'] : [])], { maxBuffer: 1 << 28, cwd: tmpdir(), env: process.env });
  const r = JSON.parse(stdout), items = r.audits['network-requests'].details.items.filter((x) => !/favicon|^data:/.test(x.url));
  return {
    scores: Object.fromEntries(['performance', 'accessibility', 'best-practices', 'seo'].map((k) => [k, Math.round(r.categories[k].score * 100)])),
    kb: Math.round(items.reduce((a, x) => a + (x.transferSize || 0), 0) / 100) / 10, requests: items.length,
    lcp: (r.audits['largest-contentful-paint'].numericValue / 1000).toFixed(1), cls: r.audits['cumulative-layout-shift'].displayValue, tbt: Math.round(r.audits['total-blocking-time'].numericValue),
    failed: Object.values(r.audits).filter((a) => a.scoreDisplayMode === 'binary' && a.score === 0).map((a) => a.id), version: r.lighthouseVersion,
  };
};
const out = JSON.parse(readFileSync(`${root}/measured.json`, 'utf8'));
for (const [id, html] of Object.entries(variants)) {
  if (only && !only.includes(id)) continue;
  const dir = mkdtempSync(`${tmpdir()}/page-`);
  cpSync(`${root}/public`, dir, { recursive: true }); if (assets) cpSync(assets, dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
  const server = createServer({ publicDir: dir, spa: false }); await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const port = server.address().port, middle = async (desktop) => {
    const all = []; for (let i = 0; i < times; i++) all.push(await lighthouse(port, desktop));
    all.sort((a, b) => a.scores.performance - b.scores.performance || b.lcp - a.lcp);
    console.log(id, desktop ? 'desktop' : 'phone', all.map((x) => Object.values(x.scores).join('/')).join('  '), JSON.stringify(all[times >> 1]));
    return all[times >> 1];
  };
  const { version, ...r } = await middle(false); out.runs[id] = r; out.version = version;
  if (id === 'clean') { const { version: _, ...d } = await middle(true); out.desktop = d; }
  server.close(); server.closeAllConnections?.();
}
out.times = ['', 'one', 'two', 'three', 'four', 'five'][times]; out.date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
writeFileSync(`${root}/measured.json`, JSON.stringify(out, null, 2));
