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

export const lamp = svg(`
<path class="sh" d="M112 44l48 50v138H70V94z"/>
<circle cx="100" cy="21" r="15" fill="none" stroke="var(--iron)" stroke-width="5"/>
<path fill="var(--iron)" d="M92 34h16l34 52H58z"/><path fill="#fff" opacity=".14" d="M92 34h6L74 86H58z"/>
<path fill="var(--iron)" d="M54 86h92v9H54zM54 212h92v14H54z"/>
<path class="glass" d="M62 95h76v117H62z"/>
<path class="flame" d="M100 116c10 15 15 22 15 31a15 15 0 0 1-30 0c0-9 5-16 15-31z"/><path class="heart" d="M100 134c5 7 7 11 7 15a7 7 0 0 1-14 0c0-4 2-8 7-15z"/>
<path fill="#fff" d="M91 164h18v48H91z"/><path fill="#d9e2dd" d="M103 164h6v48h-6z"/><path stroke="var(--iron)" stroke-width="2" d="M100 157v8"/>
<path fill="var(--iron)" d="M60 95h5v117h-5zM135 95h5v117h-5zM98.500 95h3v20h-3zM62 150h76v3H62z"/>
<path fill="#fff" opacity=".35" d="M69 101h7v45h-7z"/>`);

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

export const pail = svg(`
<path class="sh" d="M56 132h112l-13 144H69z"/>
<path fill="none" stroke="var(--iron)" stroke-width="5" d="M48 134C44 60 78 8 100 4c22 4 56 56 52 130"/>
<path fill="#5d8f93" d="M42 122h116l-14 146H56z"/><path fill="#457377" d="M126 122h32l-14 146h-20z"/><path fill="#77a8ab" d="M42 122h14l10 146H56z"/>
<g stroke="#335c60" stroke-width="1.600">${range(7).map((i) => `<path d="M${58 + i * 14} 128L${68 + i * 10.7} 268"/>`).join('')}</g>
<ellipse cx="100" cy="122" rx="58" ry="13" fill="#77a8ab"/><ellipse cx="100" cy="123" rx="50" ry="9" fill="#244a4e"/>
<path fill="var(--iron)" d="M44.500 150q55 17 111 0l-1.200 13q-54 16-108.600 0zM52.500 232q47 14 95 0l-1.200 13q-46 13-92.600 0z"/>
<circle cx="48" cy="134" r="6" fill="var(--iron)"/><circle cx="152" cy="134" r="6" fill="var(--iron)"/>`);
