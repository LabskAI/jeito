// node tools/check.mjs   every skill's format, the links between files, and the built page
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { frontmatter } from './skill-index.mjs';

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, ''), bad = [];
const read = (f) => readFileSync(`${root}/${f}`, 'utf8');
for (const name of readdirSync(`${root}/skills`)) {
  const md = read(`skills/${name}/SKILL.md`), m = frontmatter(md), at = (why) => bad.push(`skills/${name}: ${why}`);
  if (m.name !== name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) at('name must match the folder: lowercase letters, digits, single hyphens');
  if (!m.description || m.description.length > 1024) at('needs a description of at most 1024 characters');
  if (!m.license) at('needs a license');
  if (md.split('\n').length > 500) at('SKILL.md is over 500 lines');
  for (const [, f] of md.matchAll(/`((?:scripts|references|assets)\/[\w./-]+\.\w+)`/g)) if (existsSync(`${root}/skills/${name}/${f.split('/')[0]}`) && !existsSync(`${root}/skills/${name}/${f}`)) at(`names ${f}, which is not there`);
  for (const f of existsSync(`${root}/skills/${name}/scripts`) ? readdirSync(`${root}/skills/${name}/scripts`) : [])
    if (/child_process|\bfetch\(|https?\.(?:get|request)\(|\beval\(/.test(read(`skills/${name}/scripts/${f}`))) at(`${f} starts a program, calls the network or evaluates text`);
}
if (!read('README.md').includes(read('prompt.txt').trim())) bad.push('README.md: the prompt differs from prompt.txt');
if (bad.length) { console.error(bad.join('\n')); process.exitCode = 1; } else console.log('skills: ok');
execFileSync('node', [`${root}/skills/minim-page/scripts/check.mjs`, `${root}/public/index.html`], { stdio: 'inherit' });
