// The five things on the rail. Each hangs from (100, 0) in a 200 x 300 box; light comes from the left.
const svg = (inner) => `<svg viewBox="0 0 200 300" aria-hidden="true" focusable="false">${inner}</svg>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);

export const chair = svg(`
<path class="sh" d="M62 24h92v176l18 6v100h-9V206H61v100h-9V200l10-10z"/>
<g fill="var(--wood2)"><path d="M62 184h7v84h-7zM131 184h7v84h-7z"/><path d="M62 214h76v5H62zM62 244h76v5H62z"/></g>
<g fill="var(--wood)"><path d="M51 18h9v168h-9zM140 18h9v168h-9z"/><circle cx="55.500" cy="13" r="6.500"/><circle cx="144.500" cy="13" r="6.500"/>
<path d="M59 26q41-14 82 0v17q-41-13-82 0zM59 66q41-12 82 0v16q-41-11-82 0zM59 106q41-10 82 0v15q-41-9-82 0z"/></g>
<path fill="var(--wood2)" d="M59 41q41-13 82 0v3q-41-13-82 0zM59 80q41-11 82 0v3q-41-11-82 0zM59 119q41-9 82 0v3q-41-9-82 0z"/>
<path fill="#fff" d="M54 164h92l17 30H37z"/>
<g fill="var(--red)">${range(5).map((i) => `<path d="M${59 + i * 18} 164h9l${(i - 2) * 1.8 + 1.6} 30h-11z"/>`).join('')}</g>
<g fill="var(--red)" opacity=".75"><path d="M51.700 168h96.600l3.400 6H48.300zM45.500 180h109l4 7H41.500z"/></g>
<g fill="var(--wood)"><path d="M36 190h10v104H36zM154 190h10v104h-10z"/><path d="M44 218h112v6H44zM44 252h112v6H44z"/></g>
<path fill="#fff" opacity=".22" d="M51 18h3v146h-3zM140 18h3v146h-3zM36 194h3v100h-3zM154 194h3v100h-3z"/>`);

// The sun is awake by day and asleep by night. The page's colors carry the state: --rays, --rays2, --face, --turn, --open
// (1 awake, 0 asleep). Its rays, and their shadow, turn behind the strap it hangs from.
const long = range(8).map((i) => `<path d="M88 104L100 56l12 48z" transform="rotate(${i * 45} 100 152)"/>`).join('');
const wavy = range(8).map((i) => `<path d="M92 106q-6-11 1-19 6-7 3-18 13 9 11 20-2 9 2 17z" transform="rotate(${i * 45 + 22.5} 100 152)"/>`).join('');
export const sun = svg(`
<g class="sh"><path d="M97 34h6v72h-6z"/><g class="rays">${long}${wavy}</g><circle cx="100" cy="152" r="52"/></g>
<g class="rays"><g fill="var(--rays2)">${wavy}</g><g fill="var(--rays)">${long}</g></g>
<circle cx="100" cy="21" r="15" fill="none" stroke="var(--iron)" stroke-width="5"/><path fill="var(--iron)" d="M97 34h6v72h-6z"/>
<circle cx="100" cy="152" r="52" fill="var(--iron)"/><circle class="face" cx="100" cy="152" r="46"/>
<path fill="#fff" opacity=".4" d="M60 146a40 40 0 0 1 27-32l2 5a36 36 0 0 0-24 28z"/>
<g fill="var(--red)" opacity=".55"><circle cx="73" cy="162" r="7"/><circle cx="127" cy="162" r="7"/></g>
<g fill="none" stroke="#0c2b2e" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path class="shut" d="M76 146q7 7 14 0M110 146q7 7 14 0"/><path d="M75 134q8-6 16-1M109 133q8-5 16 1M100 144l-4 15h7M86 170q14 11 28 0"/></g>
<g class="eyes" fill="#0c2b2e"><circle cx="83" cy="147" r="5"/><circle cx="117" cy="147" r="5"/></g>`);

export const broom = svg(`
<path class="sh" d="M106 20h9v140l14 14 38 122H58l38-122 10-14z"/>
<path fill="none" stroke="var(--red)" stroke-width="3.500" d="M100 34q-13-20 0-32q13 12 0 32"/>
<path fill="var(--wood)" d="M95 28q5-5 10 0v132H95z"/><path fill="#fff" opacity=".25" d="M95 28l3-2v134h-3z"/>
<path fill="var(--straw)" d="M86 172q14-7 28 0q11 60 40 118H46q29-58 40-118z"/>
<path fill="var(--straw2)" d="M106 169l8 3q11 60 40 118h-28q-18-60-20-121z"/>
<g fill="none" stroke="var(--straw3)" stroke-width="1.500">${range(9).map((i) => `<path d="M${90 + i * 2.5} 174Q${84 + i * 4} 230 ${54 + i * 11.5} 290"/>`).join('')}</g>
<g fill="none" stroke="var(--red)" stroke-width="3.500"><path d="M81 194q19-6 38 0M76 210q24-7 48 0M71 226q29-8 58 0"/></g>
<path fill="var(--iron)" d="M88 154h24l3 19H85z"/><path fill="#fff" opacity=".2" d="M88 158h24v2H88zM87 164h26v2H87z"/>`);

export const clock = svg(`
<path class="sh" d="M66 28h90v92h-9v136h7v16H68v-16h7V120h-9z"/>
<path fill="var(--red2)" d="M88 0h24v22H88z"/><circle cx="100" cy="8" r="4" fill="var(--rail)"/>
<path fill="var(--red)" d="M54 18h92v96H54zM64 114h72v136H64zM57 250h86v14H57z"/><path fill="var(--red2)" d="M138 18h8v96h-8zM129 114h7v136h-7zM54 108h92v6H54zM57 259h86v5H57z"/>
<circle cx="100" cy="63" r="37" fill="#fff"/><circle cx="100" cy="63" r="37" fill="none" stroke="var(--iron)" stroke-width="3"/>
<g stroke="#0c2b2e" stroke-width="2.500">${range(12).map((i) => `<path d="M100 31v${i % 3 ? 4 : 8}" transform="rotate(${i * 30} 100 63)"/>`).join('')}</g>
<path stroke="#0c2b2e" stroke-width="4" stroke-linecap="round" d="M100 63L84 52"/><path stroke="#0c2b2e" stroke-width="3" stroke-linecap="round" d="M100 63l17-20"/><circle cx="100" cy="63" r="4" fill="#0c2b2e"/>
<path fill="var(--iron)" d="M76 124h48v114H76z"/>
<g class="pend"><path stroke="var(--brass)" stroke-width="3" d="M100 124v78"/><circle cx="100" cy="208" r="14" fill="var(--brass)"/><circle cx="96" cy="204" r="5" fill="#fff" opacity=".6"/></g>
<path fill="#fff" opacity=".18" d="M54 18h5v90h-5zM64 114h4v136h-4z"/>`);

// The keeper: a lighthouse keeper with a radar screen for a face, drawn around (540, 500). The same drawing as on
// radar.herton.work (docs/house.mjs in hertonwork/minim has it too).
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const beard = [[362, 560, 52], [382, 628, 56], [434, 682, 58], [502, 712, 60], [578, 712, 60], [646, 682, 58], [698, 628, 56], [718, 560, 52]];
const cap = 'M390 332q-46-92 40-104q110-26 220 0q86 12 40 104z', peak = 'M382 348q158-60 316 0q-20 40-158 34t-158-34z';
const small = (s) => `<g transform="translate(100 2) scale(.42) translate(-540 -122)">${s}</g>`;
const eye = (x) => `${dot(x, 476, 40, '#fffdf7')}${dot(x, 476, 20, '#0c2b2e')}${dot(x - 7, 468, 6, '#fff')}`;
export const keeper = svg(`
<g class="sh">${small(`${beard.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<circle cx="540" cy="500" r="196"/><path d="M533 122h14v110h-14z${cap}${peak}"/>`)}</g>
${small(`<path fill="var(--iron)" d="M533 122h14v110h-14z"/>${beard.map(([x, y, r], i) => dot(x, y, r, i % 2 ? '#fffdf7' : '#fbf0d0')).join('')}
${dot(540, 500, 196, '#d8981f')}${dot(540, 500, 186, '#f2b430')}${dot(540, 500, 172, '#0c2b2e')}${dot(540, 500, 166, '#0f5a4a')}
<g fill="none" stroke="#8fe3b0" stroke-width="4" opacity=".45"><circle cx="540" cy="500" r="56"/><circle cx="540" cy="500" r="112"/><circle cx="540" cy="500" r="162"/><path d="M374 500h332M540 334v332"/></g>
${dot(428, 574, 9, '#8fe3b0')}${dot(412, 448, 7, '#8fe3b0')}${eye(490)}${eye(586)}
<path fill="#0c2b2e" stroke="#0c2b2e" stroke-width="9" stroke-linejoin="round" d="M492 548q48 74 96 0z"/><path fill="#b5301b" d="M521 575q19-15 38 0q-19 17-38 0z"/>
<path fill="#1f3f6e" d="${cap}"/><path fill="#f2b430" d="M390 310q150-46 300 0v40q-150-46-300 0z"/><path fill="#0c2b2e" d="${peak}"/>
<path fill="none" stroke="#f2b430" stroke-width="6" stroke-linecap="round" d="M540 238v32M530 248h20M521 257q4 18 19 18t19-18"/>`)}`);
