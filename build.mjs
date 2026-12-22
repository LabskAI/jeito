// node build.mjs            builds every page in pages/ into public/
// A page is a folder: page.html with {{slots}}, and page.mjs that returns what goes in them. The one named in `home`
// becomes the front page; any other goes to /<folder>/. Add a folder to add a page.
// It also publishes skills/ for installers and agents: /.well-known/agent-skills/ and /llms.txt.
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { publish } from './tools/skill-index.mjs';
import { cssFor, classesIn } from './skills/sscss/scripts/sscss.mjs';
import { write as rotor } from './skills/rotor/scripts/rotor.mjs';

const site = JSON.parse(readFileSync(new URL('site.json', import.meta.url), 'utf8'));
const root = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const gz = (s) => gzipSync(s, { level: 9 }).length;

export async function render(name) {
  const { default: data } = await import(`./pages/${name}/page.mjs`);
  const slots = data({ ...site, prompt: readFileSync(`${root}/prompt.txt`, 'utf8').trim(), root, url: site.url + (name === site.home ? '' : `${name}/`) });
  let html = readFileSync(`${root}/pages/${name}/page.html`, 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in slots)) throw new Error(`${name}: nothing for {{${k}}}`);
    return slots[k];
  });
  const own = new Set([...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].flatMap((m) => [...m[1].matchAll(/\.(-?[a-zA-Z][\w-]*)/g)].map((x) => x[1])));
  const { css, unknown } = cssFor([...classesIn(html)]);
  const stray = unknown.filter((c) => !own.has(c) && !c.startsWith('ro-'));
  if (stray.length) throw new Error(`${name}: classes with no rule: ${stray.join(' ')}`);
  html = html.replace('<!--sscss-->', () => `<style data-sscss>${css}</style>`);
  const r = rotor(html);
  return { html: r.html, sscss: css, rotor: r };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  await import('./tools/readme-art.mjs'); // the README's header, from the same drawings as the front page
  const pages = readdirSync(`${root}/pages`), at = (n) => site.url + (n === site.home ? '' : `${n}/`);
  mkdirSync(`${root}/public`, { recursive: true });
  writeFileSync(`${root}/public/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
  writeFileSync(`${root}/public/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((n) => `<url><loc>${at(n)}</loc></url>`).join('')}</urlset>\n`);
  const skills = publish({ from: `${root}/skills`, to: `${root}/public/.well-known/agent-skills` });
  const list = skills.map((s) => `- [${s.name}](${site.repo.replace('//github.com/', '//raw.githubusercontent.com/')}/main/skills/${s.name}/SKILL.md): ${s.description} License: ${s.license}.`).join('\n');
  const text = readFileSync(`${root}/llms.template.txt`, 'utf8').replace('{{skills}}', () => list).replace('{{prompt}}', () => readFileSync(`${root}/prompt.txt`, 'utf8').trim()).replaceAll('{{install}}', site.install).replaceAll('{{repo}}', site.repo).replaceAll('{{url}}', site.url);
  for (const f of ['llms.txt', 'public/llms.txt']) writeFileSync(`${root}/${f}`, text);
  for (const name of pages) {
    const { html, sscss, rotor: r } = await render(name);
    const dir = name === site.home ? `${root}/public` : `${root}/public/${name}`;
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/index.html`, html);
    const build = { sscss: `sscss: ${sscss.length} B of CSS`, rotor: `rotor: ${r.names.length} effects, ${r.css.length} B`, html: html.length };
    if (name === site.home && existsSync(`${root}/measured.json`)) {
      const m = JSON.parse(readFileSync(`${root}/measured.json`, 'utf8'));
      if (JSON.stringify(m.build) !== JSON.stringify(build)) writeFileSync(`${root}/measured.json`, JSON.stringify({ ...m, build }, null, 2));
    }
    console.log(`${dir.replace(root + '/', '')}/index.html: ${(html.length / 1000).toFixed(1)} KB, ${(gz(html) / 1000).toFixed(1)} KB gzipped; ${build.sscss}; ${build.rotor}, script ${r.js.length} B`);
  }
}
