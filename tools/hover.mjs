// node tools/hover.mjs [url]   point at every effect on the bench with a real mouse and watch what the pixels do.
// Needs playwright (or playwright-core) and a browser: CHROME_PATH=/path/to/chrome node tools/hover.mjs
// Each card must visibly move when the pointer enters it anywhere, stay calm while the pointer moves inside it,
// and be back where it started after the pointer leaves.
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const need = createRequire(process.env.PLAYWRIGHT ? pathToFileURL(process.env.PLAYWRIGHT + '/') : import.meta.url);
const pw = need('playwright'), kind = process.env.BROWSER || 'chromium';
const url = process.argv[2] || 'http://localhost:2211/', always = ['spin', 'glow'], shots = 12;

const b = await pw[kind].launch({ executablePath: process.env.CHROME_PATH || undefined });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(url);
const lab = await b.newPage(); // compares two pictures: the share of pixels that differ
await lab.setContent('<canvas></canvas>');
const diff = (x, y) => lab.evaluate(async ([x, y]) => {
  const px = async (s) => { const i = new Image; i.src = 'data:image/png;base64,' + s; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext('2d'); c.drawImage(i, 0, 0); return c.getImageData(0, 0, i.width, i.height).data; };
  const [m, n] = [await px(x), await px(y)]; let d = 0;
  for (let i = 0; i < m.length; i += 4) if (Math.abs(m[i] - n[i]) + Math.abs(m[i + 1] - n[i + 1]) + Math.abs(m[i + 2] - n[i + 2]) > 60) d++;
  return d / (m.length / 4) * 100;
}, [x, y]);

let failed = 0;
for (const t of await p.$$('.tile')) {
  const name = await t.$eval('.px4 b', (e) => e.textContent), stage = await t.$('.stage');
  await t.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await p.mouse.move(2, 2); await p.waitForTimeout(2800);
  const box = await stage.boundingBox(), text = await (await t.$('small')).boundingBox();
  const clip = { x: box.x + 2, y: box.y + 30, width: box.width - 4, height: box.height - 32 };
  const shot = async () => (await p.screenshot({ clip })).toString('base64');
  const rest = await shot();
  const watch = async (from, n) => { let top = 0, last; for (let i = 0; i < n; i++) { last = await shot(); top = Math.max(top, await diff(from, last)); await p.waitForTimeout(40); } return [top, last]; };
  await p.mouse.move(text.x + 20, text.y + 8); // on the words, not on the moving part
  const [enter] = await watch(rest, shots);
  await p.waitForTimeout(1900);
  const held = await shot();
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 }); // now over the moving part itself
  const [inside] = await watch(held, shots);
  await p.mouse.move(2, 2); await p.waitForTimeout(2800);
  const after = await diff(rest, await shot());
  const calm = !always.includes(name); // the loader and the breathing light never stand still
  const bad = [enter < 1 && 'does not move', calm && inside > 1.5 && 'moves again inside the card', calm && after > 1.5 && 'does not settle'].filter(Boolean);
  if (bad.length) failed++;
  if (process.env.SHOTS) for (const [n, x] of [['rest', rest], ['held', held], ['after', await shot()]]) writeFileSync(`${process.env.SHOTS}/${name}-${n}.png`, Buffer.from(x, 'base64'));
  console.log(`${name.padEnd(8)} enter ${enter.toFixed(1).padStart(5)}%  inside ${inside.toFixed(1).padStart(5)}%  after ${after.toFixed(1).padStart(5)}%  ${bad.join(', ') || 'ok'}`);
}
await b.close();
if (failed) { console.error(`${failed} effects misbehave`); process.exitCode = 1; }
