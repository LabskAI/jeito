// What page.html leaves open: the rail, the motion bench, the measured runs, the replay, the drawers.
import { readFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import * as art from './art.mjs';
import { effects, scripts, shared, reduced, cssFor, jsFor } from '../../skills/rotor/scripts/rotor.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

export const palette = {
  light: { ink: '#0c2b2e', mut: '#3f5a5c', bg: '#fff', sf: '#e8f0ee', sf2: '#cddcd9', acc: '#0f5a5e', acci: '#fff', wall: '#f2b430', wall2: '#dc9a14', rail: '#0f5a5e', rail2: '#0a4447', iron: '#12383b', straw: '#fff0bd', rays: '#b5301b', rays2: '#fff0bd', face: '#ffd95e', turn: '0deg', grow: '1', open: '1', beam: '#fff6cf', field: '#0f5a5e', dusk: '#0c2b2e', duskink: '#fbf0d0' },
  dark: { ink: '#fbf0d0', mut: '#b7c9c3', bg: '#0a2023', sf: '#123639', sf2: '#1f4d50', acc: '#f2b430', acci: '#0c2b2e', wall: '#0d3437', wall2: '#08282a', rail: '#f2b430', rail2: '#b98112', iron: '#3d7276', straw: '#f3dc97', rays: '#8a5a1a', rays2: '#5d431b', face: '#bd8a35', turn: '-67.5deg', grow: '.8', open: '0', beam: '#f2b43033', field: '#0f5a5e', dusk: '#f2b430', duskink: '#0c2b2e' },
};
const vars = (o) => Object.entries(o).map(([k, v]) => `--${k}:${v}`).join(';');
const lum = (h) => { const x = h.length === 4 ? [...h.slice(1)].map((c) => c + c) : h.slice(1).match(/../g); const [r, g, b] = x.map((c) => { const v = parseInt(c, 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };

const tick = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l4 4 8-10"/></svg>';
const copyicon = `<span class="ro-swap" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M13 4V3H3v10h1"/></svg>${tick}</span>`;

// One thing for each project. `get` is the name its skill installs under. radar has no skill to install: it works on its page.
const projects = [
  { art: 'chair', name: 'minim', does: 'Builds the page itself: one HTML file that reacts to people, with no framework to load.', get: 'minim-page' },
  { art: 'broom', name: 'sscss', does: 'Styles it with tiny class names, then sweeps out every rule the page never used.', get: 'sscss' },
  { art: 'clock', name: 'rotor', does: 'Adds motion that helps people follow along, one effect at a time.', get: 'rotor' },
  { art: 'sun', name: 'solos', does: 'Keeps the light on: one Node file sends the page to the browser, with nothing to install. Tap the sun.', get: 'solos' },
  { art: 'keeper', name: 'radar', does: 'Reads a skill before your agent does, and shows you the lines that matter. Try it on a GitHub link.', at: 'https://radar.herton.work/' },
];
const pegs = (install) => projects.map((s, i) => {
  const thing = `<div class="ro-swing" style="animation-delay:${i * 90}ms">${art[s.art]}</div>`;
  return `<li class="peg">${s.art === 'sun'
    ? `<button type="button" class="sunbtn" commandfor="root" command="--toggle" value="flip" aria-label="Switch between day and night"><div class="ro-glow" style="--ro-light:var(--beam)">${thing}</div></button>`
    : thing}
<div class="sy3 mt5"><h3><a class="nu ro-line" href="${s.at ?? `https://github.com/hertonwork/${s.name}`}">${s.name}</a></h3><p class="small">${s.does}</p>${s.get
    ? `<button type="button" class="get r an-fx" data-copy="${install} --skill ${s.get}"><span class="ro-swap"><span>Copy install</span><span>Copied</span></span><span class="sr"> for ${s.name}</span></button>`
    : `<a class="get nu r an-fx" href="${s.at}">Check a skill</a>`}</div></li>`;
}).join('\n');

// A small live specimen of every effect. The whole card takes the pointer and data-play says what it does with it:
// "" runs the animation again, "ro-w" holds the effect back and lets it arrive again, "ro-on" is on while the pointer
// is there, and "hidden" or "ariaPressed" hands that property from the first child to the second and back.
const spans = (s) => [...s].map((c) => `<span>${c}</span>`).join('');
const demo = {
  'ro-words': '<span class="big ro-words" data-play><span>Up</span> <span>they</span> <span>come</span></span>',
  'ro-letters': `<span class="big ro-letters" data-play="ro-w">${spans('climb')}</span>`,
  'ro-show': '<span class="sq ro-show" data-play="ro-w" style="width:84px;height:52px"></span>',
  'ro-cascade': '<span class="ro-cascade gr g2" data-play="ro-w" style="width:110px"><i class="sq" style="height:12px"></i><i class="sq" style="height:12px"></i><i class="sq" style="height:12px"></i></span>',
  'ro-pop': '<span class="badge good ro-pop" data-play="ro-w" style="--ro-delay:.1s">New</span>',
  'ro-tilt': '<span style="perspective:300px"><i class="sq bk ro-tilt" data-play style="width:96px;height:58px"></i></span>',
  'ro-flood': '<span class="rel oh sq" style="width:96px;height:62px"><i class="abs flood" data-play></i></span>',
  'ro-wipe': '<span class="gr oh sq" data-play="hidden" style="width:96px;height:58px"><i class="ro-wipe sq"></i><i class="ro-wipe" hidden style="background:var(--acc)"></i></span>',
  'ro-tabs': '<span class="f ac r ro-tabs" data-play="ariaPressed" style="padding:4px;gap:4px;box-shadow:inset 0 0 0 2px;--r:6px;--ro-pill:currentColor"><i aria-pressed="true" style="width:40px;height:24px"></i><i aria-pressed="false" style="width:40px;height:24px"></i></span>',
  'ro-swap': '<span class="ro-swap big" data-play="ro-on"><span>Fail</span><span>Fixed</span></span>',
  'ro-bars': '<span class="cols ro-bars" data-play="ro-w"><i style="height:45%"></i><i style="height:70%"></i><i style="height:55%"></i><i style="height:100%"></i><i style="height:62%"></i></span>',
  'ro-draw': '<svg class="ro-draw" data-play="ro-w" width="112" height="60" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path pathLength="1" d="M5 50C30 50 30 10 56 10s26 40 51 40"/></svg>',
  'ro-fill': '<span class="oh rp" style="width:112px;height:12px;box-shadow:inset 0 0 0 2px"><b class="bk hf sq ro-fill" data-play="ro-w" style="width:72%"></b></span>',
  'ro-type': '<code class="ro-type" data-play="ro-w" style="--n:8">npm test</code>',
  'ro-spin': '<i class="ro-spin" style="font-size:38px"></i>',
  'ro-flip': '<span class="ro-flip" data-play="ro-on" style="width:92px;height:58px"><i class="sq"></i><i class="sq" style="background:var(--acc)"></i></span>',
  'ro-glow': '<span class="ro-glow" data-play="ro-on" style="--ro-light:var(--acc)"><i class="sq bk" style="width:46px;height:46px"></i></span>',
  'ro-nav': '<span class="oh r gr rel scr" data-play="ro-on" style="width:104px;height:62px;box-shadow:inset 0 0 0 2px"><i class="abs"></i><i class="ro-nav"></i></span>',
  'ro-swing': '<span class="ro-swing gr" data-play="ro-on" style="justify-items:center"><i class="sq" style="width:4px;height:34px"></i><i class="sq" style="width:34px;height:34px;border-radius:50%"></i></span>',
  'ro-arrow': '<span class="big ro-arrow" data-play="ro-on">Go <span>→</span></span>',
  'ro-line': '<span class="big ro-line" data-play="ro-on">Underline</span>',
};
const picked = ['ro-words', 'ro-swing', 'ro-show', 'ro-swap'];
const words = { stagger: () => shared.stagger(['ro-words', 'ro-bars']).length, rise: () => shared.rise().length };
const sizes = {
  own: Object.fromEntries(Object.entries(effects).map(([n, e]) => [n, [e.css.length, [...(e.needs || []), ...(e.js || [])]]])),
  shared: { reduced: reduced.length, stagger: words.stagger(), rise: words.rise(), see: scripts.see.js.length, nav: scripts.nav.js.length },
};
const names = Object.keys(effects), all = cssFor(names) + jsFor(names, ['copy', 'scene']);
sizes.all = all.length;
const weigh = (list) => { const need = new Set(list.flatMap((n) => sizes.own[n][1])); return list.reduce((a, n) => a + sizes.own[n][0], sizes.shared.reduced) + [...need].reduce((a, x) => a + sizes.shared[x], 0); };
const start = weigh(picked);
const tiles = names.map((n) => `<label class="tile"><input type="checkbox" data-model="pick.${n}"${picked.includes(n) ? ' checked' : ''}><span class="stage" aria-hidden="true">${demo[n]}</span><span class="px4 pb4 x"><b>${n.slice(3)}</b> <span class="t1 tn">${effects[n].css.length} B</span><small>${esc(effects[n].doc)}</small></span></label>`).join('\n');

const drawers = [
  ['What is a skill?', 'A folder of instructions and small tools that a coding agent reads before it starts a job. Install one, ask for a page, and the agent follows it.'],
  ['Do I have to learn minim or sscss first?', 'No. Your agent writes them. What you get is one ordinary HTML file that you can open, read and change.'],
  ['Why are there no web fonts?', 'Each one is another download before people can read. The typeface already on the device is good, and set large and tight it has plenty of character.'],
  ['What happens for people who turn motion off?', 'They get the finished page at once. Every effect starts from its finished state, so nothing goes missing without it, or without JavaScript.'],
  ['Can I use just one of them?', 'Yes. Each skill works alone, on a page you already have, in PHP, Rails, Django or plain HTML.'],
  ['What does it cost?', 'Nothing. The skills are open source, under the MIT license.'],
].map(([q, a]) => `<details name="q"><summary>${q}</summary><p>${a}</p></details>`).join('\n');

const runNames = { clean: 'This page', fonts: 'Web fonts', framework: 'A framework for motion', photo: 'One big photo', grey: 'Pale grey text' };
const runNotes = {
  clean: 'One file. Nothing else to fetch.',
  fonts: 'Four weights of a popular typeface, loaded from a stylesheet in the head.',
  framework: 'React and an animation library, loaded in the head to do the same job as the motion here.',
  photo: 'An uncompressed picture behind the headline, the way it came from the designer.',
  grey: 'The running text in a soft, fashionable grey. Speed is untouched, and fewer people can read it.',
};
const kinds = [['performance', 'Speed'], ['accessibility', 'Accessibility'], ['best-practices', 'Good practice'], ['seo', 'Search']];

export default function design({ brand, url, root, repo, install, prompt }) {
  const file = `${root}/measured.json`;
  const m = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
  const run = (id) => m?.runs?.[id] || { scores: { performance: 0, accessibility: 0, 'best-practices': 0, seo: 0 }, kb: 0, requests: 0, lcp: 0 };
  const ids = Object.keys(runNames);
  const panel = (id) => {
    const r = run(id);
    return `<div class="ro-wipe report gr g7 two" data-show="is.${id}"${id === 'clean' ? '' : ' hidden'}>
<div class="sy4"><p class="weight tn">${r.kb >= 1000 ? `${(r.kb / 1000).toFixed(1)} MB` : `${Math.round(r.kb)} KB`}</p><p>${runNotes[id]}</p><p class="small tn">${r.requests} request${r.requests === 1 ? '' : 's'}. Main content shows after ${r.lcp} s.</p></div>
<div class="scores">${kinds.map(([k, label]) => `<div class="score${r.scores[k] < 100 ? ' low' : ''}"><div class="col ro-bars"><i style="height:${r.scores[k]}%"></i></div><p class="small"><b class="bk tn">${r.scores[k]}</b>${label}</p></div>`).join('')}</div>
</div>`;
  };
  const c = run('clean'), b = m?.build || { sscss: '', rotor: '', html: 0 };
  const step = (at, text, right = '') => `<li class="row ro-show ro-on" data-at="${at}"><span class="ro-swap mark ro-on" data-at="${at}"><i class="ro-spin"></i>${tick}</span><code class="x">${text}</code>${right}</li>`;
  return {
    brand, url, repo, install, prompt: esc(prompt), copyicon, pegs: pegs(install),
    scriptline: 'The scripts are plain Node. They read and write your page and make no network calls.',
    tiles, drawers, minim: readFileSync(`${root}/skills/minim-page/assets/minim.min.js`, 'utf8').trim(),
    dark: vars(palette.dark), light: vars(palette.light),
    state: json({ flip: false, run: 'clean', is: { clean: true }, pick: Object.fromEntries(names.map((n) => [n, picked.includes(n)])), count: picked.length, kb: (start / 1000).toFixed(1), pct: Math.round(start / sizes.all * 100) }),
    sizes: json(sizes), kb0: (start / 1000).toFixed(1), count0: picked.length, pct0: Math.round(start / sizes.all * 100),
    effectCount: names.length, allKb: (all.length / 1000).toFixed(1), allGz: (gzipSync(all, { level: 9 }).length / 1000).toFixed(1),
    letters: spans(brand),
    runTabs: ids.map((id) => `<label><input type="radio" name="run" value="${id}" data-command="change:--set" data-key="run"${id === 'clean' ? ' checked' : ''}>${runNames[id]}</label>`).join(''),
    runPanels: ids.map(panel).join('\n'),
    method: m?.version ? `Lighthouse ${m.version}, phone settings, middle of ${m.times} runs on ${m.date}, on a test machine served by solos. Your own numbers will differ a little.` : 'Not measured yet.',
    habits: m?.runs?.photo ? `Fonts and a framework barely move the score, but they make the page ${Math.round(run('fonts').kb / c.kb)} and ${Math.round(run('framework').kb / c.kb)} times heavier. One big photo costs ${c.scores.performance - run('photo').scores.performance} points.` : '',
    steps: [
      step(1, 'write the state, then the HTML'),
      step(2, b.sscss),
      step(3, b.rotor),
      step(4, 'check every button and label', '<span class="ro-swap ro-on" data-at="4"><span class="badge bad">Fail</span><span class="badge good">Fixed</span></span>'),
      step(5, 'serve it and measure'),
    ].join('\n'),
    sceneScores: kinds.map(([k, label]) => `<div class="ro-show" data-at="6"><p class="f jb wf"><span>${label}</span><b class="tn">${c.scores[k]}</b></p><div class="track mt1" style="background:#1f4d50"><b class="bk hf ro-fill" data-at="6" style="width:${c.scores[k]}%;background:#f2b430"></b></div></div>`).join('\n'),
    sceneWeight: `${Math.round(c.kb)} KB in ${c.requests} request.`,
    dayRatio: ratio(palette.light.ink, palette.light.bg).toFixed(1), nightRatio: ratio(palette.dark.ink, palette.dark.bg).toFixed(1),
  };
}
