// Publishes skills/ the way installers look for it on a website: /.well-known/agent-skills/index.json, with one archive
// per skill and its checksum, plus each SKILL.md on its own so an agent can read it before anything is installed.
// Same input, same bytes: names sorted, no dates, no owners.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

export function frontmatter(md) {
  const head = md.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
  const get = (k) => (head.match(new RegExp(`^${k}:[ \\t]*(?:>-?[ \\t]*\\n((?:[ \\t]+.*(?:\\n|$))+)|(.*))`, 'm')) || []).slice(1).find(Boolean)?.replace(/\s*\n\s*/g, ' ').trim();
  return { name: get('name'), description: get('description'), license: get('license') };
}

const files = (dir, at = '') => readdirSync(`${dir}/${at}`).sort().flatMap((n) => {
  const f = at ? `${at}/${n}` : n;
  return statSync(`${dir}/${f}`).isDirectory() ? files(dir, f) : [f];
});

function tar(dir) {
  const parts = files(dir).flatMap((name) => {
    const body = readFileSync(`${dir}/${name}`), h = Buffer.alloc(512);
    if (Buffer.byteLength(name) > 100) throw new Error(`path too long for the archive: ${name}`);
    const put = (s, at) => h.write(s, at), oct = (n, len) => n.toString(8).padStart(len - 1, '0') + '\0';
    put(name, 0); put(oct(0o644, 8), 100); put(oct(0, 8), 108); put(oct(0, 8), 116); put(oct(body.length, 12), 124); put(oct(0, 12), 136);
    put('        ', 148); put('0', 156); put('ustar\0' + '00', 257);
    put(h.reduce((a, b) => a + b, 0).toString(8).padStart(6, '0') + '\0 ', 148);
    return [h, body, Buffer.alloc((512 - body.length % 512) % 512)];
  });
  return Buffer.concat([...parts, Buffer.alloc(1024)]);
}

export function publish({ from, to }) {
  rmSync(to, { recursive: true, force: true });
  const skills = readdirSync(from).sort().map((name) => {
    const md = readFileSync(`${from}/${name}/SKILL.md`, 'utf8'), meta = frontmatter(md);
    if (meta.name !== name || !meta.description || meta.description.length > 1024) throw new Error(`${name}: SKILL.md needs the folder's name and a description of at most 1024 characters`);
    const archive = gzipSync(tar(`${from}/${name}`), { level: 9 });
    mkdirSync(`${to}/${name}`, { recursive: true });
    writeFileSync(`${to}/${name}/SKILL.md`, md);
    writeFileSync(`${to}/${name}.tar.gz`, archive);
    return { ...meta, digest: `sha256:${createHash('sha256').update(archive).digest('hex')}` };
  });
  writeFileSync(`${to}/index.json`, JSON.stringify({
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: skills.map(({ name, description, digest }) => ({ name, type: 'archive', description, url: `/.well-known/agent-skills/${name}.tar.gz`, digest })),
  }, null, 2) + '\n');
  return skills;
}
