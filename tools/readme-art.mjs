// Draws the header of README.md, by day and by night, into .github/readme/. npm run build runs it.
// The things on the rail and their colors are the site's own, from pages/design/. The letters are outlines of Inter
// Display ExtraBold (SIL Open Font License), so the picture is the same on every machine and loads nothing else.
// Each name turns half way round while its letters stay upright. minim, sscss and rotor are palindromes, so they come
// out as they went in. server comes out as revres, shakes its head and turns on.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as art from '../pages/design/art.mjs';
import { palette } from '../pages/design/page.mjs';

const things = [['minim', art.chair], ['sscss', art.broom], ['rotor', art.clock], ['server', art.lamp]];
const headline = 'Beautiful pages, built to be used.';
const W = 1280, H = 680, rail = 170, column = 296, big = 78, name = 62, thing = 1.06;
const cycle = 10, rounds = 6; // it plays for a minute, then rests

// letter: [advance, outline], 1000 to the em, with the baseline at 0
const xHeight = 516;
const letters = {
  ',': [254, 'M21 158H138L213 -125H54Z'],
  '.': [254, 'M127 9C178 9 219 -32 219 -83C219 -134 178 -175 127 -175C77 -175 36 -134 36 -83C36 -32 77 9 127 9Z'],
  'B': [647, 'M47 0H372C533 0 625 -85 625 -206C625 -309 555 -375 464 -381V-382C546 -400 599 -459 599 -543C599 -652 511 -728 350 -728H47ZM218 -135V-304H344C407 -304 445 -271 445 -218C445 -166 406 -135 343 -135ZM218 -432V-593H333C389 -593 424 -562 424 -513C424 -463 389 -432 333 -432Z'],
  'a': [567, 'M205 9C277 9 324 -17 354 -72H356V0H521V-347C521 -461 438 -527 288 -527C139 -527 54 -460 47 -349H203C207 -384 235 -406 282 -406C327 -406 354 -385 354 -354V-352C354 -321 320 -314 228 -306C118 -297 28 -260 28 -144C28 -42 102 9 205 9ZM256 -101C215 -101 187 -120 187 -152C187 -186 219 -204 264 -211C306 -218 337 -224 355 -232V-186C355 -135 312 -101 256 -101Z'],
  'b': [611, 'M362 11C498 11 585 -96 585 -259C585 -417 494 -527 364 -527C297 -527 249 -501 216 -446H215V-728H47V0H213V-80H214C240 -20 294 11 362 11ZM315 -123C251 -123 208 -176 208 -259C208 -340 251 -393 315 -393C377 -393 415 -343 415 -259C415 -174 377 -123 315 -123Z'],
  'c': [568, 'M292 12C438 12 542 -78 545 -204H382C376 -154 345 -122 295 -122C233 -122 196 -173 196 -258C196 -342 232 -394 295 -394C345 -394 377 -362 383 -313H545C538 -439 436 -527 292 -527C132 -527 25 -418 25 -258C25 -97 132 12 292 12Z'],
  'd': [611, 'M249 11C316 11 370 -20 397 -80H397V0H564V-728H396V-446H395C362 -501 314 -527 247 -527C116 -527 25 -417 25 -259C25 -96 113 11 249 11ZM295 -123C234 -123 196 -174 196 -259C196 -343 234 -393 295 -393C359 -393 402 -340 402 -259C402 -176 359 -123 295 -123Z'],
  'e': [572, 'M291 12C421 12 525 -61 544 -165H394C381 -131 346 -109 297 -109C230 -109 191 -151 189 -216H548V-262C548 -418 441 -527 287 -527C134 -527 25 -415 25 -258C25 -101 133 12 291 12ZM190 -317C198 -371 234 -403 291 -403C347 -403 384 -371 392 -317Z'],
  'f': [397, 'M377 -516H271V-543C271 -583 286 -598 326 -598H377V-728H284C161 -728 103 -678 103 -573V-516H9V-386H103V0H271V-386H377Z'],
  'g': [611, 'M301 211C462 211 564 140 564 -28V-516H397V-443H396C364 -498 314 -527 247 -527C116 -527 25 -417 25 -263C25 -112 113 -3 249 -3C316 -3 369 -30 396 -91H397V-12C397 57 364 92 301 92C253 92 220 72 211 40H51C66 139 143 211 301 211ZM295 -135C234 -135 196 -184 196 -266C196 -348 234 -396 295 -396C359 -396 402 -345 402 -266C402 -187 359 -135 295 -135Z'],
  'i': [262, 'M47 0H215V-516H47ZM130 -566C185 -566 223 -602 223 -651C223 -700 185 -735 130 -735C77 -735 38 -700 38 -651C38 -602 77 -566 130 -566Z'],
  'l': [262, 'M215 -728H47V0H215Z'],
  'm': [902, 'M47 0H215V-300C215 -357 249 -391 294 -391C340 -391 371 -358 371 -308V0H531V-304C531 -356 562 -391 609 -391C655 -391 687 -361 687 -306V0H855V-343C855 -458 783 -527 681 -527C607 -527 542 -490 516 -423C495 -490 435 -527 366 -527C299 -527 238 -493 208 -419V-516H47Z'],
  'n': [601, 'M215 -280C215 -351 249 -383 302 -383C355 -383 386 -350 386 -289V0H554V-324C554 -451 489 -527 377 -527C299 -527 247 -491 213 -432V-516H47V0H215Z'],
  'o': [593, 'M297 12C458 12 568 -94 568 -258C568 -420 458 -527 297 -527C135 -527 25 -420 25 -258C25 -94 135 12 297 12ZM297 -122C238 -122 196 -170 196 -258C196 -345 238 -394 297 -394C355 -394 398 -345 398 -258C398 -170 355 -122 297 -122Z'],
  'p': [611, 'M47 204H215V-77H217C244 -20 294 11 362 11C498 11 585 -96 585 -259C585 -417 494 -527 364 -527C297 -527 246 -500 215 -448H213V-516H47ZM315 -123C251 -123 208 -176 208 -259C208 -340 251 -393 315 -393C377 -393 415 -343 415 -259C415 -174 377 -123 315 -123Z'],
  'r': [394, 'M47 0H215V-264C215 -337 256 -379 316 -379C341 -379 371 -378 383 -378V-517C369 -517 355 -518 337 -518C268 -518 229 -490 211 -425H209V-516H47Z'],
  's': [539, 'M274 13C419 13 517 -59 517 -165C517 -241 467 -286 361 -305L257 -324C222 -331 202 -345 202 -367C202 -392 227 -411 271 -411C315 -411 348 -384 349 -348H503C500 -458 409 -526 265 -526C122 -526 34 -461 34 -359C34 -277 88 -225 190 -207L283 -190C324 -183 346 -169 346 -147C346 -121 318 -103 272 -103C223 -103 193 -127 188 -165H22C32 -55 132 13 274 13Z'],
  't': [392, 'M372 -516H266V-656H97V-516H9V-386H97V-145C97 -45 153 0 276 0H372V-130H313C276 -130 266 -140 266 -173V-386H372Z'],
  'u': [601, 'M224 11C302 11 354 -24 388 -83V0H554V-516H386V-235C386 -165 352 -132 299 -132C246 -132 215 -166 215 -227V-516H47V-191C47 -64 112 11 224 11Z'],
  'v': [571, 'M190 0H381L569 -516H395L322 -278C310 -237 299 -197 288 -156C276 -197 265 -237 252 -278L178 -516H2Z']
};
// where each letter of the headline starts, with the font's own kerning
const starts = [0, 647, 1228, 1795, 2396, 2788, 3050, 3447, 4048, 4310, 4509, 5129, 5696, 6307, 6879, 7417, 7629, 7829, 8439, 9041, 9302, 9569, 9961, 10161, 10547, 11140, 11340, 11951, 12522, 12722, 13323, 13862, 14434, 15044];

const n = (v) => String(Math.round(v * 100) / 100);
const inner = (svg) => svg.replace(/^<svg[^>]*>\s*|\s*<\/svg>$/g, '');
const own = readFileSync(new URL('../pages/design/page.html', import.meta.url), 'utf8').match(/--wood:[^}]+/)[0]; // wood, red, straw, brass
const used = [...new Set(headline + things.map(([t]) => t).join(''))].filter((c) => letters[c]);
const id = (c) => `l${c.charCodeAt(0)}`;

const title = [...headline].map((c, i) => (letters[c] ? `<use href="#${id(c)}" x="${starts[i] - i * 22}"/>` : '')).join('');
const word = (text) => {
  const widths = [...text].map((c) => letters[c][0] - 20), total = widths.reduce((a, b) => a + b);
  let x = -total / 2;
  return [...text].map((c, i) => { const at = x + widths[i] / 2; x += widths[i]; return `<g transform="translate(${n(at * name / 1000)})"><g class="k"><use href="#${id(c)}" transform="scale(${name / 1000})translate(${n(-letters[c][0] / 2)} ${n(xHeight / 2)})"/></g></g>`; }).join('');
};
const columns = things.map(([text, svg], i) => {
  const x = W / 2 + (i - (things.length - 1) / 2) * column, joke = text === [...text].reverse().join('') ? '' : ' j';
  const beam = svg === art.lamp ? '<ellipse class="b" cx="100" cy="165" rx="190" ry="165" fill="url(#beam)"/>' : ''; // it lights the wall, so it stays put
  return `<g style="--t:${n(1.2 + i * 0.7)}s"><g transform="translate(${n(x - 100 * thing)} ${rail + 15})scale(${thing})">${beam}<g class="h">${inner(svg)}</g></g>
<g transform="translate(${n(x)} ${rail + 17})"><circle cx="4" cy="5" r="13" fill="var(--rail2)"/><circle r="13" fill="var(--red)"/><circle cx="-4" cy="-4.500" r="4.500" fill="#fff" opacity=".4"/></g>
<g transform="translate(${n(x)} ${H - 106})"><g class="s${joke}"><g class="w${joke}">${word(text)}</g></g></g></g>`;
}).join('\n');

const draw = (colors) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<style>
svg{${Object.entries(colors).map(([k, v]) => `--${k}:${v}`).join(';')};${own}}
.t,.w{fill:var(--ink)}.sh{fill:var(--wall2);transform:translate(10px,9px)}
.h{transform-origin:100px 0;animation:h ${cycle}s ease-in-out var(--t) ${rounds} both}
.w,.k{animation:w ${cycle}s cubic-bezier(.5,-.25,.3,1.25) var(--t) ${rounds} both}.k{animation-name:k}
.w.j{animation-name:wj}.w.j .k{animation-name:kj}.s.j{animation:no ${cycle}s linear var(--t) ${rounds} both}
.glass{fill:var(--glass)}.flame{fill:var(--fire)}.heart{fill:var(--heart)}
.flame,.heart{transform-origin:100px 160px;animation:f .9s ease-in-out ${Math.round((cycle * rounds) / 0.9)} alternate}.b{transform-origin:100px 165px;animation:b 5s ease-in-out ${(cycle * rounds) / 5} alternate}
.pend{transform-origin:100px 124px;animation:p 1.6s ease-in-out ${Math.round((cycle * rounds) / 1.6)} alternate}
@keyframes w{0%{transform:rotate(0)}9%,to{transform:rotate(180deg)}}@keyframes k{0%{transform:rotate(0)}9%,to{transform:rotate(-180deg)}}
@keyframes wj{0%{transform:rotate(0)}9%,26%{transform:rotate(180deg)}35%,to{transform:rotate(360deg)}}@keyframes kj{0%{transform:rotate(0)}9%,26%{transform:rotate(-180deg)}35%,to{transform:rotate(-360deg)}}
@keyframes no{0%,12%,22%,to{transform:none}13.500%,16.500%,19.500%{transform:translateX(-9px)}15%,18%,21%{transform:translateX(9px)}}
@keyframes h{0%,30%,to{transform:none}3%{transform:rotate(4deg)}8%{transform:rotate(-3deg)}13%{transform:rotate(2deg)}18%{transform:rotate(-1.200deg)}23%{transform:rotate(.6deg)}}
@keyframes p{0%{transform:rotate(5deg)}to{transform:rotate(-5deg)}}@keyframes f{to{transform:scale(.93,1.06)}}@keyframes b{0%{opacity:.6;transform:scale(.92)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs>${used.map((c) => `<path id="${id(c)}" d="${letters[c][1]}"/>`).join('')}</defs>
<radialGradient id="beam"><stop stop-color="var(--beam)"/><stop offset="1" stop-color="var(--beam)" stop-opacity="0"/></radialGradient>
<clipPath id="card"><rect width="${W}" height="${H}" rx="26"/></clipPath>
<g clip-path="url(#card)"><path fill="var(--wall)" d="M0 0h${W}v${H}H0z"/><path fill="var(--wall2)" d="M0 ${rail + 34}h${W}v7H0z"/><path fill="var(--rail)" d="M0 ${rail}h${W}v28H0z"/><path fill="var(--rail2)" d="M0 ${rail + 28}h${W}v6H0z"/>
<g class="t" transform="translate(${n((W - (starts.at(-1) + letters['.'][0] - (headline.length - 1) * 22) * big / 1000) / 2)} 112)scale(${big / 1000})">${title}</g>
${columns}</g>
</svg>
`;

const out = new URL('../.github/readme/', import.meta.url);
mkdirSync(out, { recursive: true });
for (const [file, colors] of [['day.svg', palette.light], ['night.svg', palette.dark]]) {
  const svg = draw(colors);
  writeFileSync(new URL(file, out), svg);
  console.log(`.github/readme/${file}: ${(svg.length / 1000).toFixed(1)} KB`);
}
