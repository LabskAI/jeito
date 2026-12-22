// node tools/sync-skills.mjs [name...]
// Brings the skills that live in other repositories up to date: copies each from its repository, applies the change in
// patches/<name>.patch when there is one, and records the commit in skills.json. When a change has landed at the
// source, delete its patch. rotor is not in skills.json: it is built here, from rotor/.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const list = JSON.parse(readFileSync(`${root}/skills.json`, 'utf8')), only = process.argv.slice(2), clones = {};
const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
for (const [name, s] of Object.entries(list)) {
  if (only.length && !only.includes(name)) continue;
  const dir = clones[s.repo] ||= (() => { const d = mkdtempSync(`${tmpdir()}/skill-`); execFileSync('git', ['clone', '-q', '--depth', '1', s.repo, d], { stdio: 'inherit' }); return d; })();
  rmSync(`${root}/skills/${name}`, { recursive: true, force: true });
  cpSync(`${dir}/${s.path}`, `${root}/skills/${name}`, { recursive: true });
  rmSync(`${root}/skills/${name}/evals`, { recursive: true, force: true });   // test cases for the source repository, no use to an agent
  const patch = `${root}/patches/${name}.patch`;
  if (existsSync(patch)) execFileSync('patch', ['-p1', '-s', '-d', `${root}/skills/${name}`, '-i', patch], { stdio: 'inherit' });
  s.commit = git(dir, 'rev-parse', '--short', 'HEAD');
  console.log(`${name}: ${s.commit}${existsSync(patch) ? ', patched' : ''}`);
}
const line = ([n, s]) => `  "${n}": ${JSON.stringify(s).replace(/([{,:])"/g, '$1 "').replace(/^\{ /, '{ ').replace(/\}$/, ' }')}`;
writeFileSync(`${root}/skills.json`, `{\n${Object.entries(list).map(line).join(',\n')}\n}\n`);
