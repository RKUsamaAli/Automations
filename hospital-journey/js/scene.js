/* Drawing library: people, furniture and rooms for the patient journey.
   World units: floor line at y=760, ceiling at y=70. Every room function returns
   {svg, w, a} where a holds named x positions (anchors) used by the steps. */
window.J = window.J || {};
(() => {
const IC = J.IC = {opd:'img/opd.svg',lab:'img/lab.svg',rad:'img/radiology.svg',bill:'img/bms.svg',pat:'img/patient.svg',appt:'img/appointment.svg',ims:'img/ims.svg',ipd:'img/ipd.svg',fas:'img/fas-dashboard.svg',hr:'img/employee.svg',pay:'img/payroll.svg',doc:'img/doctor-share.svg',co:'img/company.svg'};
const FLOOR = 760;
const sh = (c, a = -18) => { const n = parseInt(c.slice(1), 16); const f = v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0'); return '#' + f((n >> 16) + a) + f((n >> 8 & 255) + a) + f((n & 255) + a); };
J.sh = sh;

/* ---------- people ---------- */
// head, facing right, centred on the neck top
function head(o) {
  const s = o.skin, hr = o.hair || '#2b2220', d = sh(s, -22);
  let back = '', front = '';
  if (o.style === 'scarf') {
    back = `<path d="M-24,4 Q-28,-30 2,-32 Q28,-32 24,-2 L26,30 Q8,40 -10,30 Q-30,24 -24,4Z" fill="${o.scarf}"/>`;
    front = `<path d="M-22,-4 Q-20,-28 4,-27 Q22,-26 22,-10 Q12,-20 -2,-18 Q-12,-10 -14,8 Q-16,20 -10,30 Q-26,22 -22,-4Z" fill="${o.scarf}"/><path d="M-10,30 Q8,40 26,30 Q30,48 10,56 Q-12,52 -10,30Z" fill="${sh(o.scarf,-12)}"/>`;
  } else if (o.style === 'bun') {
    back = `<circle cx="-18" cy="-14" r="10" fill="${hr}"/>`;
    front = `<path d="M-19,0 Q-22,-26 4,-24 Q22,-22 20,-8 Q8,-16 -4,-11 Q-10,-2 -12,8 Q-20,6 -19,0Z" fill="${hr}"/>`;
  } else if (o.style === 'long') {
    back = `<path d="M-20,-6 Q-26,24 -18,40 L-4,40 L-6,0Z" fill="${hr}"/>`;
    front = `<path d="M-19,0 Q-22,-26 4,-24 Q22,-22 20,-8 Q8,-16 -4,-11 Q-10,-2 -12,8 Q-20,6 -19,0Z" fill="${hr}"/>`;
  } else if (o.style === 'bald') {
    front = `<path d="M-19,2 Q-20,-12 -12,-16 Q-14,-4 -12,8Z" fill="${hr}"/>`;
  } else if (o.style !== 'none') { // short
    front = `<path d="M-19,2 Q-22,-24 2,-25 Q22,-25 21,-10 Q16,-16 6,-15 Q-6,-14 -10,-4 Q-12,4 -12,8 Q-19,8 -19,2Z" fill="${hr}"/>`;
  }
  if (o.cap) front += `<path d="M-18,-12 Q0,-30 20,-14 L20,-6 L-18,-4Z" fill="${o.cap}"/>`;
  const beard = o.beard ? `<path d="M-6,8 Q-4,24 8,24 Q18,22 19,10 Q12,16 4,14 Q-2,12 -6,8Z" fill="${hr}"/>` : '';
  const mask = o.mask ? `<path d="M2,-1 L21,0 Q22,12 14,16 L2,14Z" fill="#cfe5e8"/><path d="M2,1 L-10,-2 M2,12 L-10,10" stroke="#cfe5e8" stroke-width="2"/>` : `<path d="M10,11 q4,2.5 8,0" stroke="#9b5a45" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const glasses = o.glasses ? `<circle cx="11" cy="-3" r="5.5" fill="none" stroke="#3b4a46" stroke-width="1.8"/><path d="M5.5,-4 L-8,-6" stroke="#3b4a46" stroke-width="1.8"/>` : '';
  return `${back}<circle cx="-7" cy="2" r="5" fill="${d}"/><circle cx="0" cy="0" r="19.5" fill="${s}"/>
   <circle cx="11" cy="7" r="4" fill="#f29b86" opacity=".35"/>
   <ellipse cx="11" cy="-3" rx="2.3" ry="2.9" fill="#2a2a2a"/><path d="M7,-10 q4,-2.5 8,0" stroke="${o.style==='scarf'?'#3a2a22':hr}" stroke-width="2" fill="none" stroke-linecap="round"/>
   <path d="M18.5,0 q3,4 -1,6" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round"/>${mask}${beard}${glasses}${front}`;
}
// torso shapes
function torso(o, sit) {
  const t = o.top, len = o.long ? 70 : 96;
  if (sit) {
    return `<path d="M-23,-160 Q0,-168 23,-160 Q29,-124 27,-${o.long ? 84 : 92} Q36,-84 ${o.long ? 52 : 30},-80 L${o.long ? 50 : 28},-66 L-26,-66 Q-30,-120 -23,-160Z" fill="${t}"/>
     ${o.coat ? `<path d="M-23,-160 Q0,-168 23,-160 Q29,-124 27,-90 Q40,-84 52,-80 L50,-66 L-26,-66 Q-30,-120 -23,-160Z" fill="#fbfdfc" stroke="#dbe5e1" stroke-width="1.5"/><path d="M6,-160 L10,-120 L4,-110" stroke="#dbe5e1" stroke-width="2" fill="none"/>` : ''}`;
  }
  const hem = -len;
  return `<path d="M-23,-186 Q0,-194 23,-186 Q30,-140 ${o.long ? 33 : 27},${hem} L${o.long ? -33 : -27},${hem} Q-30,-140 -23,-186Z" fill="${t}"/>
   ${o.long ? `<path d="M-33,${hem} L33,${hem}" stroke="${sh(t,-16)}" stroke-width="3"/>` : ''}
   ${o.coat ? `<path d="M-24,-186 Q0,-194 24,-186 Q32,-130 32,-64 L-32,-64 Q-32,-130 -24,-186Z" fill="#fbfdfc" stroke="#dbe5e1" stroke-width="1.5"/><path d="M6,-186 L12,-140 L4,-126 L8,-64" stroke="#dbe5e1" stroke-width="2" fill="none"/><rect x="12" y="-150" width="12" height="14" rx="2" fill="#eef4f1"/>` : ''}
   ${o.steth ? `<path d="M-6,-188 Q-14,-150 0,-142 Q14,-146 10,-188" stroke="#3b4a46" stroke-width="3" fill="none"/><circle cx="0" cy="-140" r="5" fill="#9aa9a4"/>` : ''}
   ${o.badge ? `<rect x="10" y="-160" width="12" height="16" rx="2" fill="#fff" stroke="${sh(t,-20)}"/>` : ''}`;
}
// standing/walking figure; ids on limbs are prefixed so JS can rotate them
J.person = function (o, id = '') {
  const b = o.bottom, sk = o.skin, arm = o.coat ? '#fbfdfc' : o.top;
  const leg = (cls, col, shoe) => `<g ${id ? `id="${id}${cls}"` : ''} class="limb"><rect x="-8" y="-106" width="16" height="100" rx="8" fill="${col}"/><path d="M-10,-12 L16,-12 Q24,-10 24,-3 L24,0 L-10,0Z" fill="${shoe}"/></g>`;
  const armG = (cls, col, hand, fore) => `<g ${id ? `id="${id}${cls}"` : ''} class="limb"><rect x="-7" y="-182" width="14" height="44" rx="7" fill="${col}" stroke="${sh(col, -26)}" stroke-width="1.5"/>
     <g ${id ? `id="${id}${fore}"` : ''} class="limb2"><rect x="-6.5" y="-146" width="13" height="40" rx="6.5" fill="${col}" stroke="${sh(col, -26)}" stroke-width="1.5"/><circle cx="0" cy="-104" r="7.5" fill="${hand}"/>${fore === 'fF' && id ? `<g id="${id}hold"></g>` : ''}</g></g>`;
  return `${o.shadow === false ? '' : `<ellipse cx="4" cy="0" rx="34" ry="6" fill="#1f3a36" opacity=".1"/>`}
   ${armG('aB', sh(arm, -14), sh(sk, -12), 'fB')}
   ${leg('lB', sh(b, -16), sh(o.shoe || '#3b3b3b', -12))}
   ${leg('lF', b, o.shoe || '#3b3b3b')}
   ${torso(o)}
   <rect x="-6" y="-202" width="12" height="18" fill="${sh(sk, -14)}"/>
   <g transform="translate(2,-216)">${head(o)}</g>
   ${armG('aF', sh(arm, -8), sk, 'fF')}`;
};
// seated figure, hip at (0,-78); chair is drawn separately
J.sitter = function (o, pose = 'lap') {
  const b = o.bottom, sk = o.skin, arm = o.coat ? '#fbfdfc' : o.top;
  const lower = `<rect x="-8" y="-86" width="58" height="17" rx="8.5" fill="${sh(b,-14)}"/><rect x="38" y="-82" width="16" height="78" rx="8" fill="${sh(b,-14)}"/><path d="M36,-12 L62,-12 Q70,-10 70,-3 L70,0 L36,0Z" fill="${sh(o.shoe||'#3b3b3b',-10)}"/>
   <rect x="-4" y="-84" width="58" height="17" rx="8.5" fill="${b}"/><rect x="44" y="-80" width="16" height="76" rx="8" fill="${b}"/><path d="M42,-12 L68,-12 Q76,-10 76,-3 L76,0 L42,0Z" fill="${o.shoe||'#3b3b3b'}"/>`;
  const armP = pose === 'desk'
    ? `<rect x="-7" y="-156" width="14" height="44" rx="7" fill="${arm}"/><rect x="-6" y="-122" width="48" height="13" rx="6.5" fill="${arm}"/><circle cx="44" cy="-115" r="7.5" fill="${sk}"/>`
    : `<rect x="-7" y="-156" width="14" height="44" rx="7" fill="${arm}"/><rect x="-6" y="-122" width="40" height="13" rx="6.5" fill="${arm}" transform="rotate(14 0 -116)"/><circle cx="36" cy="-106" r="7.5" fill="${sk}"/>`;
  return `${lower}${torso(o, true)}<rect x="-6" y="-176" width="12" height="18" fill="${sh(sk,-14)}"/><g transform="translate(2,-190)">${head(o)}</g>${armP}`;
};
// lying on the back, head to the left; origin = middle of the body on the bed surface
J.lier = o => `<g transform="translate(118,-20) rotate(-90)">${J.person({...o, shadow:false})}</g>`;

/* ---------- objects ---------- */
const plaque = (x, y, w, icon, t, sub) => `<g filter="url(#soft)"><rect x="${x}" y="${y}" width="${w}" height="${sub ? 74 : 60}" rx="14" fill="#fff"/></g>
  <image href="${icon}" x="${x + 16}" y="${y + 13}" width="${sub ? 46 : 34}" height="${sub ? 46 : 34}"/>
  <text x="${x + (sub ? 74 : 60)}" y="${y + (sub ? 36 : 38)}" font-size="${sub ? 27 : 22}" font-weight="800" fill="#1f3a36">${t}</text>${sub ? `<text x="${x + 75}" y="${y + 58}" font-size="14" font-weight="600" fill="#586870">${sub}</text>` : ''}`;
J.plaque = plaque;
const plant = (x, s = 1) => `<g transform="translate(${x},${FLOOR}) scale(${s})"><path d="M-22,0 L-26,-46 L26,-46 L22,0Z" fill="#e8d9c0"/><rect x="-28" y="-52" width="56" height="8" rx="3" fill="#dccaa9"/>${[[-18,-90,22],[12,-104,26],[0,-130,24],[-24,-120,18],[22,-74,18]].map(([a,b,r])=>`<ellipse cx="${a}" cy="${b}" rx="${r*.6}" ry="${r}" fill="${b<-100?'#6fae94':'#8cc2ab'}" transform="rotate(${a} ${a} ${b})"/>`).join('')}</g>`;
const tree = (x, s = 1) => `<g transform="translate(${x},${FLOOR}) scale(${s})"><rect x="-6" y="-120" width="12" height="120" fill="#a08566"/><circle cx="0" cy="-160" r="58" fill="#b9dccd"/><circle cx="-30" cy="-130" r="38" fill="#a7d1bf"/><circle cx="34" cy="-128" r="34" fill="#c6e3d6"/></g>`;
const chair = (x, c = '#7fb8a6') => `<g transform="translate(${x},${FLOOR})"><rect x="-30" y="-78" width="64" height="11" rx="5" fill="${c}"/><rect x="-34" y="-150" width="11" height="80" rx="5" fill="${c}"/><rect x="-26" y="-68" width="5" height="68" fill="#9aa9a4"/><rect x="24" y="-68" width="5" height="68" fill="#9aa9a4"/></g>`;
const stool = x => `<g transform="translate(${x},${FLOOR})"><rect x="-24" y="-78" width="50" height="11" rx="5" fill="#7fb8a6"/><rect x="-2" y="-68" width="6" height="60" fill="#9aa9a4"/><rect x="-18" y="-8" width="38" height="8" rx="4" fill="#9aa9a4"/></g>`;
const seated = (x, o, pose) => `${chair(x)}<g transform="translate(${x},${FLOOR})">${J.sitter(o, pose)}</g>`;
const standing = (x, o, flip) => `<g transform="translate(${x},${FLOOR})${flip ? ' scale(-1,1)' : ''}">${J.person(o)}</g>`;
const monitor = (x, y, w = 120, cls = '') => `<g transform="translate(${x},${y})"><rect x="0" y="0" width="${w}" height="${w * .7}" rx="8" fill="#1f3a36"/><rect x="7" y="7" width="${w - 14}" height="${w * .7 - 14}" rx="4" fill="url(#scr)"/>
  <rect x="16" y="16" width="${w * .33}" height="6" rx="3" fill="#bfe0d4"/><rect x="16" y="28" width="${w * .7}" height="5" rx="2" fill="#5f9b8a"/><rect x="16" y="38" width="${w * .58}" height="5" rx="2" fill="#5f9b8a"/><rect x="16" y="48" width="${w * .64}" height="5" rx="2" fill="#5f9b8a"/>
  <rect x="${w * .55}" y="${w * .7 - 26}" width="${w * .33}" height="10" rx="3" fill="#8fd0bb" class="blink ${cls}"/>
  <rect x="${w / 2 - 6}" y="${w * .7}" width="12" height="18" fill="#9aa9a4"/><rect x="${w / 2 - 24}" y="${w * .7 + 14}" width="48" height="6" rx="3" fill="#9aa9a4"/></g>`;
const counter = (x, w, label, c = '#2d6254') => `<rect x="${x - 10}" y="550" width="${w + 20}" height="18" rx="6" fill="#cfe5dc"/><rect x="${x}" y="566" width="${w}" height="194" rx="4" fill="${c}"/><rect x="${x}" y="566" width="${w}" height="14" fill="${sh(c,-14)}"/><rect x="${x + 20}" y="600" width="${w - 40}" height="2" fill="${sh(c,18)}"/>${label ? `<text x="${x + w / 2}" y="680" text-anchor="middle" font-size="20" font-weight="800" fill="#bfe0d4" letter-spacing="1">${label}</text>` : ''}`;
const desk = (x, w) => `<rect x="${x}" y="600" width="${w}" height="14" rx="5" fill="#d9c7a7"/><rect x="${x + 10}" y="614" width="${w - 20}" height="146" fill="#e8d9c0"/><rect x="${x + 20}" y="630" width="${w * .4}" height="50" rx="4" fill="#dccaa9"/><circle cx="${x + 20 + w * .2}" cy="655" r="4" fill="#b59f7c"/>`;
const doorway = (x, label, icon, sub) => `<g><rect x="${x - 14}" y="70" width="28" height="370" fill="#d3e3dc"/><rect x="${x - 80}" y="420" width="160" height="22" fill="#d3e3dc"/><rect x="${x - 80}" y="442" width="8" height="318" fill="#c4d9d1"/><rect x="${x + 72}" y="442" width="8" height="318" fill="#c4d9d1"/>${label ? plaque(x - 110, 340, 220, icon, label) : ''}</g>`;
const wallClock = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="#d3e3dc" stroke-width="5"/><path d="M${x},${y - 18} V${y} L${x + 14},${y + 9}" stroke="#1f3a36" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const frame = (x, y, w, h, c = '#cfe5dc') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff" stroke="#d9c7a7" stroke-width="5"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" fill="${c}"/>`;
const shelf = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="10" rx="3" fill="#d9c7a7"/>${Array.from({ length: Math.floor(w / 34) }, (_, i) => `<rect x="${x + 8 + i * 34}" y="${y - 30 - (i % 3) * 6}" width="24" height="${30 + (i % 3) * 6}" rx="3" fill="${['#b7d6ca','#f3dfb8','#cfc2e6','#f6cfc5','#bfdcf0'][i % 5]}"/>`).join('')}`;
const bed = (x, w = 260, curtain) => `${curtain ? `<path d="M${x - 40},120 L${x + w + 40},120" stroke="#9aa9a4" stroke-width="5"/><path d="M${x - 40},124 Q${x - 20},300 ${x - 40},560 L${x - 10},560 Q${x + 10},300 ${x - 10},124Z" fill="#cfe2f0" opacity=".9"/>` : ''}
  <rect x="${x}" y="590" width="${w}" height="34" rx="10" fill="#fff" stroke="#d3e3dc" stroke-width="3"/><rect x="${x - 6}" y="540" width="14" height="110" rx="6" fill="#9fb3ab"/><rect x="${x + w - 8}" y="566" width="14" height="84" rx="6" fill="#9fb3ab"/>
  <rect x="${x + 10}" y="574" width="70" height="22" rx="11" fill="#eef4f1"/><rect x="${x + 20}" y="624" width="${w - 40}" height="10" fill="#9fb3ab"/>
  <rect x="${x + 16}" y="634" width="8" height="110" fill="#9aa9a4"/><rect x="${x + w - 24}" y="634" width="8" height="110" fill="#9aa9a4"/><circle cx="${x + 20}" cy="748" r="11" fill="#6b7b76"/><circle cx="${x + w - 20}" cy="748" r="11" fill="#6b7b76"/>`;
const ivStand = x => `<rect x="${x}" y="360" width="5" height="390" fill="#9aa9a4"/><rect x="${x - 18}" y="356" width="40" height="5" rx="2" fill="#9aa9a4"/><rect x="${x - 16}" y="362" width="18" height="34" rx="5" fill="#e3f1fb" stroke="#bcd6e8"/><path d="M${x - 7},396 Q${x - 30},500 ${x - 60},560" stroke="#bcd6e8" stroke-width="2" fill="none"/><rect x="${x - 22}" y="740" width="50" height="8" rx="4" fill="#9aa9a4"/>`;
const tubes = (x, y) => `<rect x="${x}" y="${y}" width="90" height="12" rx="3" fill="#d3e3dc"/>${['#7c4dbb','#e04848','#3b82c4','#f2b134','#7c4dbb'].map((c, i) => `<rect x="${x + 6 + i * 17}" y="${y - 34}" width="10" height="38" rx="5" fill="#eef4f1" stroke="#c9d8d2"/><rect x="${x + 5 + i * 17}" y="${y - 40}" width="12" height="9" rx="2" fill="${c}"/>`).join('')}`;
const phone = (x, y) => `<g transform="translate(${x},${y})"><rect x="0" y="0" width="54" height="96" rx="10" fill="#1f3a36"/><rect x="4" y="8" width="46" height="80" rx="5" fill="#e9f7f0"/><rect x="8" y="20" width="34" height="14" rx="5" fill="#fff"/><rect x="12" y="40" width="34" height="18" rx="5" fill="#cfeedd"/></g>`;
J.parts = { plaque, plant, tree, chair, stool, seated, standing, monitor, counter, desk, doorway, wallClock, frame, shelf, bed, ivStand, tubes };

/* ---------- cast ---------- */
const C = J.cast = {
  sana:   {skin:'#e8b590',style:'scarf',scarf:'#c9a3d9',top:'#7d6bb5',bottom:'#5b4b8f',shoe:'#6b4b3b',long:1},
  ahmed:  {skin:'#c98f6b',style:'short',hair:'#2b2220',beard:1,top:'#5b8fc7',bottom:'#4f5b66',shoe:'#3b3b3b'},
  rukh:   {skin:'#d9a07c',style:'scarf',scarf:'#f2f2ee',top:'#3e8e86',bottom:'#2f6f68',shoe:'#5a4a3a',long:1},
  recep:  {skin:'#c98f6b',style:'bun',hair:'#2b2220',top:'#2d6254',bottom:'#244d43',badge:1},
  nurse:  {skin:'#d8a383',style:'bun',hair:'#2b2220',top:'#7fb8a6',bottom:'#5e9c88',shoe:'#fff',cap:'#fff'},
  hamza:  {skin:'#c99272',style:'short',hair:'#2b2220',beard:1,top:'#5b7f9c',bottom:'#3e4a55',coat:1,steth:1},
  sadia:  {skin:'#e0ac8a',style:'scarf',scarf:'#2d6254',top:'#5b7f9c',bottom:'#3e4a55',coat:1,steth:1},
  farah:  {skin:'#e3b08f',style:'bun',hair:'#3a2a22',top:'#8a6fb0',bottom:'#4a4060',coat:1,glasses:1},
  tech:   {skin:'#b98262',style:'short',hair:'#1f1a18',top:'#4b8bb5',bottom:'#3d4f5c',coat:1},
  phleb:  {skin:'#d6a07f',style:'scarf',scarf:'#7fb8a6',top:'#7fb8a6',bottom:'#5e9c88',shoe:'#fff'},
  sono:   {skin:'#c48a68',style:'short',hair:'#2b2220',top:'#5ba3a8',bottom:'#3f7d82',shoe:'#fff'},
  radio:  {skin:'#d19a78',style:'bald',hair:'#5a4a40',beard:1,top:'#6a7f99',bottom:'#3e4a55',coat:1,glasses:1},
  clerk:  {skin:'#c98f6b',style:'short',hair:'#2b2220',top:'#e8eef2',bottom:'#3e4a55',badge:1},
  surg:   {skin:'#d19a78',style:'none',top:'#3f9a8c',bottom:'#2f7a6e',cap:'#3f9a8c',mask:1,shoe:'#fff'},
  surg2:  {skin:'#e0ac8a',style:'none',top:'#3f9a8c',bottom:'#2f7a6e',cap:'#5fb7a8',mask:1,shoe:'#fff'},
  pharm:  {skin:'#c48a68',style:'short',hair:'#2b2220',top:'#7aa7c7',bottom:'#3e4a55',coat:1},
  cash:   {skin:'#d8a383',style:'scarf',scarf:'#e39a7a',top:'#2d6254',bottom:'#244d43',badge:1},
  asst:   {skin:'#c98f6b',style:'short',hair:'#2b2220',top:'#2d6254',bottom:'#3e4a55',badge:1},
  old:    {skin:'#c99a78',style:'bald',hair:'#d9d9d9',top:'#8a9fb0',bottom:'#55616b'},
  mom:    {skin:'#e0ac8a',style:'scarf',scarf:'#f6cfc5',top:'#e39a7a',bottom:'#9b5a45',long:1},
  man2:   {skin:'#b98262',style:'short',hair:'#1f1a18',top:'#c7a35b',bottom:'#55616b'}
};

/* ---------- rooms ---------- */
const R = J.rooms = {};
// building fronts. a.door = door centre; edge = where the inside starts
R.front = (x, kind) => {
  const H = kind === 'hosp' ? 610 : kind === 'clinic' ? 460 : 400, W = kind === 'hosp' ? 1070 : kind === 'clinic' ? 760 : 560;
  const top = FLOOR - H, bx = x + 260, door = bx + W / 2 - (kind === 'hosp' ? 30 : 0);
  const name = kind === 'hosp' ? 'City Care Hospital' : kind === 'clinic' ? 'Family Care Clinic' : 'Dr. Hamza Rafiq';
  const sub = kind === 'doc' ? 'Family Physician · Clinic' : '';
  let win = '';
  const rows = kind === 'hosp' ? 2 : 1;
  for (let r = 0; r < rows; r++) for (let c = 0; c < Math.floor(W / 140); c++) {
    const wx = bx + 70 + c * 140;
    if (Math.abs(wx + 50 - door) < 180 && r === rows - 1 && kind !== 'hosp') continue;
    if (kind === 'hosp' && r === 1 && Math.abs(wx + 50 - (door + 20)) < 260) continue;
    win += `<rect x="${wx}" y="${top + (kind === 'hosp' ? 60 : 130) + r * 130}" width="100" height="84" rx="4" fill="url(#glass)" stroke="#c4d9d1" stroke-width="4"/><rect x="${wx + 48}" y="${top + (kind === 'hosp' ? 60 : 130) + r * 130}" width="4" height="84" fill="#c4d9d1"/>`;
  }
  const signY = kind === 'hosp' ? top + 200 : top + 36;
  const signW = kind === 'doc' ? 400 : 470;
  const svg = `
   ${[[x - 300, 380], [x - 140, 300], [x + 20, 420], [x + 120, 330]].map(([bx2, h]) => `<rect x="${bx2}" y="${FLOOR - h}" width="140" height="${h}" fill="#dcebe5"/>${[0,1,2,3,4,5].map(r => `<rect x="${bx2 + 20}" y="${FLOOR + 30 - h + r * 48}" width="100" height="14" fill="#e9f3ef"/>`).join('')}`).join('')}
   ${tree(x + 40, 1.1)}${tree(x - 200, .9)}
   <g transform="translate(${x - 60},${FLOOR})"><path d="M-110,-30 Q-112,-62 -80,-66 L-40,-100 Q-20,-112 30,-110 L70,-110 Q92,-108 104,-70 L120,-64 Q134,-60 132,-30Z" fill="#7aa7c7"/><path d="M-34,-94 L-2,-104 L28,-104 L28,-70 L-58,-68Z" fill="#dff0f8"/><path d="M38,-104 L66,-104 Q80,-102 88,-72 L38,-70Z" fill="#dff0f8"/><circle cx="-66" cy="-26" r="24" fill="#34433f"/><circle cx="-66" cy="-26" r="10" fill="#c9d3cf"/><circle cx="88" cy="-26" r="24" fill="#34433f"/><circle cx="88" cy="-26" r="10" fill="#c9d3cf"/></g>
   <g filter="url(#soft)"><rect x="${bx}" y="${top}" width="${W}" height="${H}" fill="#fff"/></g>
   <rect x="${bx}" y="${top}" width="${W}" height="24" fill="#2d6254"/>${win}
   <rect x="${door - signW / 2}" y="${signY}" width="${signW}" height="${sub ? 86 : 70}" rx="12" fill="#2d6254"/><image href="${IC.opd}" x="${door - signW / 2 + 20}" y="${signY + 12}" width="46" height="46"/>
   <text x="${door - signW / 2 + 82}" y="${signY + 48}" font-size="34" font-weight="800" fill="#fff">${name}</text>${sub ? `<text x="${door - signW / 2 + 84}" y="${signY + 74}" font-size="16" font-weight="600" fill="#bfe0d4">${sub}</text>` : ''}
   <rect x="${door - 160}" y="500" width="320" height="22" rx="4" fill="#2d6254"/><rect x="${door - 148}" y="522" width="8" height="238" fill="#c4d9d1"/><rect x="${door + 140}" y="522" width="8" height="238" fill="#c4d9d1"/>
   <text x="${door}" y="516" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${kind === 'hosp' ? 'MAIN ENTRANCE' : 'ENTRANCE'}</text>
   <rect x="${door - 130}" y="536" width="260" height="224" fill="url(#deep)"/>
   <g class="dL"><rect x="${door - 130}" y="536" width="130" height="224" fill="url(#glass)" opacity=".92" stroke="#9fc2b5" stroke-width="4"/><rect x="${door - 18}" y="610" width="6" height="60" rx="3" fill="#9fc2b5"/></g>
   <g class="dR"><rect x="${door}" y="536" width="130" height="224" fill="url(#glass)" opacity=".92" stroke="#9fc2b5" stroke-width="4"/><rect x="${door + 12}" y="610" width="6" height="60" rx="3" fill="#9fc2b5"/></g>
   ${plant(door - 200, 1.2)}${plant(door + 200, 1.2)}
   ${kind === 'hosp' ? `<rect x="${bx + W - 270}" y="560" width="200" height="200" fill="#f4f9f7" stroke="#c4d9d1" stroke-width="4"/><rect x="${bx + W - 280}" y="520" width="220" height="34" rx="6" fill="#c5221f"/><text x="${bx + W - 170}" y="543" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">EMERGENCY</text>` : ''}`;
  return { svg, w: bx + W - x, a: { start: x + 180, door, edge: bx + W }, door };
};
// generic interior background for a stretch
R.inside = (x, w) => `<rect x="${x}" y="0" width="${w}" height="760" fill="#f4f9f7"/><rect x="${x}" y="0" width="${w}" height="70" fill="#fff"/>
  ${Array.from({ length: Math.ceil(w / 230) }, (_, i) => `<rect x="${x + 90 + i * 230}" y="62" width="120" height="10" rx="4" fill="#fff8e6" stroke="#efe3c4"/>`).join('')}
  <rect x="${x}" y="580" width="${w}" height="180" fill="#e2efe9"/><rect x="${x}" y="580" width="${w}" height="6" fill="#d3e3dc"/>
  <rect x="${x}" y="760" width="${w}" height="400" fill="#eaf1ee"/>${Array.from({ length: Math.ceil(w / 120) }, (_, i) => `<rect x="${x + i * 120}" y="760" width="2" height="160" fill="#dce6e2"/>`).join('')}`;
R.entry = x => ({ w: 260, a: { in: x + 140 }, svg: `<rect x="${x - 30}" y="0" width="40" height="760" fill="#d3e3dc"/><rect x="${x + 50}" y="440" width="150" height="320" fill="url(#glass)" stroke="#9fc2b5" stroke-width="5"/><rect x="${x + 120}" y="440" width="5" height="320" fill="#9fc2b5"/><rect x="${x + 50}" y="754" width="150" height="10" rx="4" fill="#2d6254" opacity=".6"/>` });

R.reception = (x, o = {}) => {
  const title = o.small ? 'Front desk' : 'Reception', who = o.who || C.recep;
  const svg = `${plaque(x + 160, 150, 520, IC.pat, title, o.small ? 'Appointments · Tokens · Fees' : 'Registration · Appointments · Tokens', true)}
   ${wallClock(x + 790, 200)}${shelf(x + 460, 300, 300)}
   ${o.small ? '' : `${seated(x + 30, C.old)}`}${plant(x + 150, 1)}
   <g transform="translate(${x + 610},640) scale(-1,1)" class="type">${J.sitter(who, 'desk')}</g>
   ${monitor(x + 500, 446)}
   <g id="rcpt" class="fx" data-on="receipt"><rect x="${x + 410}" y="476" width="34" height="62" rx="2" fill="#fff" stroke="#c9d8d2"/><rect x="${x + 416}" y="486" width="22" height="3" fill="#9fb3ab"/><rect x="${x + 416}" y="494" width="16" height="3" fill="#9fb3ab"/><text x="${x + 427}" y="520" text-anchor="middle" font-size="14" font-weight="800" fill="#2d6254">${o.tok || 14}</text></g>
   <rect x="${x + 396}" y="520" width="62" height="30" rx="6" fill="#dfe7e3"/><rect x="${x + 404}" y="518" width="46" height="5" rx="2" fill="#8a9a94"/>
   ${o.small ? '' : `<g class="fx" data-on="card"><rect x="${x + 668}" y="508" width="52" height="34" rx="4" fill="#fff" stroke="#9fc2b5" stroke-width="2"/><rect x="${x + 668}" y="508" width="52" height="9" rx="3" fill="#2d6254"/><rect x="${x + 674}" y="524" width="22" height="3" fill="#9fb3ab"/><rect x="${x + 674}" y="531" width="30" height="3" fill="#9fb3ab"/></g><rect x="${x + 656}" y="530" width="76" height="22" rx="6" fill="#cfd9d5"/>`}
   ${counter(x + 360, 400, o.small ? 'FRONT DESK' : 'RECEPTION')}`;
  return { svg, w: 900, a: { stand: x + 290, cam: x + 470 } };
};
R.signs = (x, list) => {
  const svg = `${seated(x + 60, C.mom)}${chair(x + 130)}
   <g filter="url(#soft)"><rect x="${x + 200}" y="110" width="660" height="${90 + Math.ceil(list.length / 2) * 72}" rx="18" fill="#fff"/></g>
   <rect x="${x + 200}" y="110" width="660" height="50" rx="18" fill="#2d6254"/><rect x="${x + 200}" y="140" width="660" height="20" fill="#2d6254"/>
   <text x="${x + 530}" y="144" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">Departments</text>
   <rect x="${x + 520}" y="80" width="6" height="30" fill="#9aa9a4"/><rect x="${x + 534}" y="80" width="6" height="30" fill="#9aa9a4"/>
   ${list.map(([n, k, a], i) => { const cx = x + 230 + (i % 2) * 320, cy = 178 + Math.floor(i / 2) * 72; return `<rect x="${cx}" y="${cy}" width="300" height="60" rx="12" fill="${i == 0 ? '#e2efe9' : '#f6faf8'}" ${i == 0 ? 'stroke="#2d6254" stroke-width="3"' : ''}/><image href="${IC[k]}" x="${cx + 12}" y="${cy + 12}" width="36" height="36"/><text x="${cx + 60}" y="${cy + 38}" font-size="22" font-weight="700" fill="#1f3a36">${n}</text><text x="${cx + 280}" y="${cy + 40}" text-anchor="end" font-size="30" font-weight="800" fill="#2d6254">${a}</text>`; }).join('')}
   ${plant(x + 900, 1)}`;
  return { svg, w: 980, a: { look: x + 520 } };
};
// waiting area with token board and optional vitals corner
R.waiting = (x, o = {}) => {
  const seats = [x + 90, x + 170, x + 250, x + 330, x + 410], tk = o.tok || 14;
  const vit = o.vitals === false ? '' : `
   ${plaque(x + 600, 230, 240, IC.opd, 'Vitals')}
   ${stool(x + 680)}
   <rect x="${x + 760}" y="560" width="150" height="12" rx="4" fill="#d9c7a7"/><rect x="${x + 770}" y="572" width="10" height="188" fill="#c9b796"/><rect x="${x + 890}" y="572" width="10" height="188" fill="#c9b796"/>
   <g transform="translate(${x + 790},500)"><rect width="76" height="60" rx="8" fill="#fff" stroke="#c4d9d1" stroke-width="3"/><rect x="8" y="8" width="60" height="30" rx="4" fill="#1f3a36"/><text x="38" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="#8fd0bb">118/76</text><circle cx="20" cy="48" r="5" fill="#ea4335"/><path d="M76,40 Q110,60 96,100" stroke="#6b7b76" stroke-width="4" fill="none"/></g>
   ${J.parts.standing(x + 830, o.nurse || C.nurse, true)}`;
  const svg = `${plaque(x + 60, 150, 360, IC.opd, o.title || 'OPD waiting', o.sub || 'Tokens are called in order', true)}
   <g filter="url(#soft)"><rect x="${x + 70}" y="270" width="340" height="190" rx="14" fill="#1f3a36"/></g>
   <rect x="${x + 70}" y="270" width="340" height="44" rx="14" fill="#2d6254"/><rect x="${x + 70}" y="296" width="340" height="18" fill="#2d6254"/>
   <text x="${x + 240}" y="300" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${o.board || 'Dr. Hamza Rafiq · Room 3'}</text>
   <text x="${x + 100}" y="350" font-size="15" font-weight="700" fill="#8fd0bb">NOW SERVING</text><text x="${x + 270}" y="350" font-size="15" font-weight="700" fill="#8fd0bb">NEXT</text>
   <g class="fx" data-off="called"><text x="${x + 100}" y="430" font-size="72" font-weight="800" fill="#fff">${tk - 1}</text><text x="${x + 270}" y="430" font-size="56" font-weight="800" fill="#fbd36b">${tk}</text></g>
   <g class="fx" data-on="called"><text x="${x + 100}" y="430" font-size="72" font-weight="800" fill="#fbd36b" class="blink">${tk}</text><text x="${x + 270}" y="430" font-size="56" font-weight="800" fill="#fff">${tk + 1}</text></g>
   ${chair(seats[0])}<g transform="translate(${seats[0]},${FLOOR})">${J.sitter(C.man2)}</g>
   ${chair(seats[1])}${chair(seats[2])}<g transform="translate(${seats[2]},${FLOOR})">${J.sitter(C.old)}</g>${chair(seats[3])}${o.vitals === false ? chair(seats[4]) : ''}
   ${vit}`;
  return { svg, w: o.vitals === false ? 560 : 980, a: { seat: seats[1], vit: x + 680, board: x + 240, nurse: x + 830 } };
};
R.doctor = (x, o = {}) => {
  const d = o.doc || C.hamza;
  const svg = `${J.parts.doorway(x, o.label || 'Room 3', IC.opd)}
   ${plaque(x + 160, 150, 420, IC.doc, o.name || 'Dr. Hamza Rafiq', o.spec || 'General Physician', true)}
   ${frame(x + 640, 170, 90, 110, '#e8f1ee')}${frame(x + 750, 190, 70, 90, '#f3e6cf')}
   <rect x="${x + 840}" y="250" width="10" height="490" fill="#9aa9a4"/><path d="M${x + 845},260 Q${x + 880},420 ${x + 845},560 L${x + 940},560 Q${x + 900},420 ${x + 940},260Z" fill="#cfe2f0" opacity=".85"/>
   <rect x="${x + 860}" y="560" width="200" height="40" rx="12" fill="#e3f1fb" stroke="#bcd6e8" stroke-width="3"/><rect x="${x + 870}" y="600" width="10" height="160" fill="#9aa9a4"/><rect x="${x + 1040}" y="600" width="10" height="160" fill="#9aa9a4"/>
   ${chair(x + 330, '#c7a35b')}
   <g transform="translate(${x + 640},${FLOOR}) scale(-1,1)" class="type">${J.sitter(d, 'desk')}</g>
   ${desk(x + 420, 300)}${monitor(x + 520, 486, 110)}
   <g class="fx" data-on="${o.rx || 'rx'}"><rect x="${x + 450}" y="580" width="40" height="22" rx="2" fill="#fff" stroke="#c9d8d2"/></g>`;
  return { svg, w: 1100, a: { chair: x + 330, door: x, cam: x + 480 } };
};
R.labFront = (x, o = {}) => {
  const svg = `${J.parts.doorway(x, '', '')}
   ${plaque(x + 120, 150, 470, IC.lab, o.title || 'Laboratory', 'Lab counter · Sample collection', true)}
   ${shelf(x + 150, 330, 240)}
   <g transform="translate(${x + 360},640) scale(-1,1)" class="type">${J.sitter(o.who || C.clerk, 'desk')}</g>
   ${monitor(x + 250, 446)}${counter(x + 140, 300, 'LAB')}
   ${chair(x + 520)}${chair(x + 590)}
   <!-- phlebotomy -->
   ${plaque(x + 680, 240, 260, IC.lab, 'Phlebotomy')}
   <g transform="translate(${x + 760},${FLOOR})"><rect x="-36" y="-82" width="76" height="16" rx="6" fill="#5e9c88"/><rect x="-40" y="-170" width="16" height="100" rx="7" fill="#5e9c88"/><rect x="28" y="-112" width="60" height="12" rx="6" fill="#5e9c88"/><rect x="32" y="-100" width="8" height="34" fill="#9aa9a4"/><rect x="-30" y="-68" width="6" height="68" fill="#9aa9a4"/><rect x="28" y="-68" width="6" height="68" fill="#9aa9a4"/></g>
   <rect x="${x + 930}" y="580" width="150" height="12" rx="4" fill="#d9c7a7"/><rect x="${x + 940}" y="592" width="10" height="168" fill="#c9b796"/><rect x="${x + 1060}" y="592" width="10" height="168" fill="#c9b796"/>
   ${tubes(x + 940, 570)}
   <g transform="translate(${x + 1040},540)"><rect width="40" height="30" rx="5" fill="#dfe7e3"/><g class="fx" data-on="label"><rect x="6" y="-16" width="28" height="18" rx="2" fill="#fff" stroke="#c9d8d2"/><rect x="10" y="-12" width="20" height="8" fill="url(#bars)"/></g></g>
   ${J.parts.standing(x + 900, C.phleb, true)}`;
  return { svg, w: 1140, a: { stand: x + 80, seatW: x + 520, phleb: x + 760, cam: x + 300 } };
};
R.labBack = (x, o = {}) => {
  const svg = `<rect x="${x}" y="70" width="${o.short ? 900 : 1200}" height="690" fill="#eef5fa"/><rect x="${x - 14}" y="70" width="28" height="690" fill="#d3e3dc"/>
   ${plaque(x + 60, 140, 360, IC.lab, o.title || 'Pathology lab', 'Staff only', true)}
   <rect x="${x + 40}" y="600" width="${o.short ? 800 : 1100}" height="16" rx="5" fill="#cfd9d5"/><rect x="${x + 50}" y="616" width="${o.short ? 780 : 1080}" height="144" fill="#e3ebe8"/>
   ${[...Array(o.short ? 6 : 9)].map((_, i) => `<rect x="${x + 70 + i * 120}" y="636" width="100" height="100" rx="6" fill="#dbe5e1"/>`).join('')}
   <!-- receiving tray -->
   <rect x="${x + 70}" y="560" width="120" height="40" rx="6" fill="#d3e3dc"/>${tubes(x + 85, 590)}
   <g class="fx" data-on="recv"><rect x="${x + 64}" y="520" width="132" height="26" rx="13" fill="#1e8e5a"/><text x="${x + 130}" y="538" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">ACCEPTED</text></g>
   <!-- analyser -->
   <g transform="translate(${x + 240},420)"><rect width="200" height="180" rx="14" fill="#f8fbfa" stroke="#c4d9d1" stroke-width="3"/><rect x="18" y="20" width="96" height="62" rx="6" fill="#1f3a36"/><path d="M26,64 L44,46 L60,58 L78,34 L104,50" stroke="#8fd0bb" stroke-width="3" fill="none"/><rect x="130" y="22" width="52" height="10" rx="4" fill="#cfe5dc"/><rect x="130" y="40" width="40" height="10" rx="4" fill="#cfe5dc"/><rect x="18" y="104" width="164" height="54" rx="8" fill="#e3ebe8"/>${[0,1,2,3,4,5].map(i=>`<rect x="${30+i*24}" y="112" width="12" height="36" rx="6" fill="#fff" stroke="#c9d8d2"/>`).join('')}</g>
   <g transform="translate(${x + 470},560)"><rect width="70" height="40" rx="20" fill="#cfd9d5"/><circle cx="35" cy="14" r="12" fill="#9fb3ab"/></g>
   <g transform="translate(${x + 600},${FLOOR}) scale(-1,1)">${J.sitter(C.tech, 'desk')}</g>${monitor(x + 540, 470, 100)}
   ${o.short ? '' : `<!-- pathologist -->${frame(x + 860, 200, 100, 120, '#e6e0f2')}
   <g transform="translate(${x + 1040},${FLOOR}) scale(-1,1)">${J.sitter(C.farah, 'desk')}</g>${monitor(x + 900, 470, 110)}
   <g class="fx" data-on="signed"><rect x="${x + 880}" y="420" width="140" height="30" rx="15" fill="#2d6254"/><text x="${x + 950}" y="440" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">FINAL · SIGNED</text></g>`}`;
  return { svg, w: o.short ? 900 : 1200, a: { tray: x + 140, tech: x + 450, path: x + 960, mid: x + 600 } };
};
R.radiology = x => {
  const svg = `${J.parts.doorway(x, '', '')}
   ${plaque(x + 100, 150, 430, IC.rad, 'Radiology', 'X-ray · Ultrasound · CT', true)}
   <g transform="translate(${x + 300},640) scale(-1,1)">${J.sitter(C.clerk, 'desk')}</g>${monitor(x + 190, 446)}${counter(x + 110, 280, 'RADIOLOGY')}
   <!-- ultrasound room -->
   <rect x="${x + 440}" y="70" width="560" height="690" fill="#e9f1f6"/><rect x="${x + 426}" y="70" width="28" height="300" fill="#d3e3dc"/>
   ${plaque(x + 560, 200, 280, IC.rad, 'Ultrasound room')}
   <rect x="${x + 520}" y="590" width="300" height="28" rx="10" fill="#e3f1fb" stroke="#bcd6e8" stroke-width="3"/><rect x="${x + 540}" y="618" width="12" height="142" fill="#9aa9a4"/><rect x="${x + 790}" y="618" width="12" height="142" fill="#9aa9a4"/>
   <g transform="translate(${x + 860},480)"><rect x="0" y="0" width="110" height="80" rx="8" fill="#1f3a36"/><rect x="8" y="8" width="94" height="64" rx="4" fill="#222"/><path d="M30,60 Q55,14 80,60Z" fill="#555"/><ellipse cx="56" cy="44" rx="10" ry="6" fill="#888"/><rect x="40" y="80" width="30" height="40" fill="#cfd9d5"/><rect x="10" y="120" width="90" height="140" rx="10" fill="#e3ebe8"/><circle cx="25" cy="270" r="10" fill="#6b7b76"/><circle cx="85" cy="270" r="10" fill="#6b7b76"/></g>
   ${J.parts.standing(x + 860, C.sono, true)}
   <!-- reading room -->
   <rect x="${x + 1000}" y="70" width="28" height="370" fill="#d3e3dc"/>
   ${plaque(x + 1060, 200, 300, IC.rad, 'Reporting')}
   <g transform="translate(${x + 1300},${FLOOR}) scale(-1,1)" class="type">${J.sitter(C.radio, 'desk')}</g>${desk(x + 1080, 260)}
   <g transform="translate(${x + 1090},470)"><rect width="90" height="70" rx="6" fill="#1f3a36"/><rect x="6" y="6" width="78" height="58" fill="#111"/><path d="M30,14 Q45,30 30,56 M60,14 Q45,30 60,56" stroke="#aaa" stroke-width="5" fill="none"/><rect x="96" y="0" width="90" height="70" rx="6" fill="#1f3a36"/><rect x="102" y="6" width="78" height="58" fill="#e8f1ee"/><rect x="110" y="14" width="50" height="5" fill="#9fb3ab"/><rect x="110" y="24" width="60" height="4" fill="#cfd9d5"/><rect x="110" y="32" width="56" height="4" fill="#cfd9d5"/><rect x="110" y="40" width="44" height="4" fill="#cfd9d5"/></g>
   <g class="fx" data-on="radpub"><rect x="${x + 1090}" y="420" width="180" height="30" rx="15" fill="#2d6254"/><text x="${x + 1180}" y="440" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">REPORT PUBLISHED</text></g>`;
  return { svg, w: 1440, a: { stand: x + 60, bed: x + 670, bedY: 590, read: x + 1180, cam: x + 260 } };
};
R.admission = x => {
  const beds = ['F','O','O','F','C','O','S','O','R','O','F','O'];
  const col = { F: '#8fd0bb', O: '#cfd9d5', C: '#f3dfb8', R: '#cfc2e6', S: '#8fd0bb' };
  const svg = `${J.parts.doorway(x, '', '')}${plaque(x + 100, 150, 400, IC.ipd, 'Admissions', 'Beds · Advance · Wristband', true)}
   <g filter="url(#soft)"><rect x="${x + 560}" y="140" width="420" height="300" rx="16" fill="#1f3a36"/></g>
   <text x="${x + 590}" y="182" font-size="20" font-weight="800" fill="#fff">Bed board · Surgical ward</text>
   ${beds.map((b, i) => { const bx = x + 590 + (i % 6) * 64, by = 205 + Math.floor(i / 6) * 100; const label = 'S-' + String(i + 1).padStart(2, '0'); return `<rect x="${bx}" y="${by}" width="54" height="80" rx="8" fill="${col[b]}"/><text x="${bx + 27}" y="${by + 72}" text-anchor="middle" font-size="12" font-weight="800" fill="#1f3a36">${label}</text><rect x="${bx + 10}" y="${by + 14}" width="34" height="28" rx="5" fill="#fff" opacity=".6"/>`; }).join('')}
   <g class="fx" data-on="bed"><rect x="${x + 590 + 0 * 64}" y="${305}" width="54" height="80" rx="8" fill="#2d6254"/><text x="${x + 617}" y="377" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">S-07</text><rect x="${x + 600}" y="319" width="34" height="28" rx="5" fill="#fff" opacity=".8"/></g>
   <g transform="translate(${x + 330},640) scale(-1,1)" class="type">${J.sitter(C.clerk, 'desk')}</g>${monitor(x + 220, 446)}${counter(x + 140, 300, 'ADMISSIONS')}`;
  return { svg, w: 1040, a: { stand: x + 80, cam: x + 470 } };
};
R.ot = x => {
  const svg = `<rect x="${x}" y="70" width="1000" height="690" fill="#e3f1ef"/><rect x="${x - 14}" y="70" width="28" height="690" fill="#d3e3dc"/>
   ${plaque(x + 60, 140, 380, IC.ipd, 'Operation theatre', 'OT 2 · General surgery', true)}
   <g class="blink" style="animation-duration:3s"><rect x="${x + 520}" y="60" width="16" height="90" fill="#9aa9a4"/><ellipse cx="${x + 528}" cy="170" rx="120" ry="26" fill="#cfd9d5"/><ellipse cx="${x + 528}" cy="176" rx="96" ry="16" fill="#fffbe8"/></g>
   <path d="M${x + 432},190 L${x + 400},560 L${x + 660},560 L${x + 624},190Z" fill="#fffbe8" opacity=".35"/>
   <rect x="${x + 380}" y="590" width="300" height="24" rx="8" fill="#cfd9d5"/><rect x="${x + 510}" y="614" width="40" height="146" fill="#9aa9a4"/><rect x="${x + 460}" y="740" width="140" height="20" rx="8" fill="#9aa9a4"/>
   <g transform="translate(${x + 780},440)"><rect width="120" height="90" rx="8" fill="#1f3a36"/><path d="M10,50 L35,50 L45,25 L55,75 L65,50 L110,50" stroke="#8fd0bb" stroke-width="3" fill="none"/><text x="14" y="22" font-size="13" font-weight="800" fill="#8fd0bb">HR 82</text><rect x="54" y="90" width="12" height="230" fill="#9aa9a4"/></g>
   <rect x="${x + 120}" y="620" width="160" height="10" rx="4" fill="#cfd9d5"/><rect x="${x + 130}" y="630" width="8" height="130" fill="#9aa9a4"/><rect x="${x + 262}" y="630" width="8" height="130" fill="#9aa9a4"/>${[0,1,2,3].map(i=>`<rect x="${x + 140 + i * 30}" y="606" width="22" height="14" rx="3" fill="#bfd6e0"/>`).join('')}
   ${J.parts.standing(x + 360, C.surg2)}${J.parts.standing(x + 720, C.surg, true)}`;
  return { svg, w: 1000, a: { table: x + 530, tableY: 590, cam: x + 520 } };
};
R.ward = x => {
  const svg = `${J.parts.doorway(x, '', '')}${plaque(x + 100, 150, 400, IC.ipd, 'Surgical ward', 'Beds S-01 to S-12', true)}
   ${frame(x + 560, 170, 200, 150, '#dff0f8')}<rect x="${x + 655}" y="180" width="8" height="130" fill="#fff"/>
   ${J.parts.bed(x + 120, 280, true)}<g transform="translate(${x + 260},590)">${J.lier(C.old)}</g><rect x="${x + 150}" y="572" width="230" height="40" rx="14" fill="#cfe2f0" opacity=".95"/>
   ${J.parts.bed(x + 600, 280, true)}<rect x="${x + 640}" y="530" width="70" height="26" rx="6" fill="#2d6254"/><text x="${x + 675}" y="549" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">S-07</text>
   ${J.parts.ivStand(x + 940)}
   ${J.parts.standing(x + 1010, C.nurse, true)}<g transform="translate(${x + 975},${FLOOR - 120})"><rect width="30" height="40" rx="4" fill="#1f3a36"/><rect x="3" y="4" width="24" height="30" rx="2" fill="#8fd0bb"/></g>`;
  return { svg, w: 1120, a: { bed: x + 740, bedY: 590, cam: x + 640 } };
};
R.billing = (x, o = {}) => {
  const svg = `${J.parts.doorway(x, '', '')}${plaque(x + 100, 150, 420, IC.bill, o.title || 'Billing · Discharge', o.sub || 'Final bill · Advance · Refund', true)}
   <g transform="translate(${x + 340},640) scale(-1,1)" class="type">${J.sitter(C.cash, 'desk')}</g>${monitor(x + 230, 446)}${counter(x + 150, 300, 'BILLING')}
   <rect x="${x + 166}" y="520" width="62" height="30" rx="6" fill="#dfe7e3"/>${plant(x + 560, 1)}`;
  return { svg, w: 660, a: { stand: x + 90, cam: x + 280 } };
};
R.pharmacy = (x, o = {}) => {
  const svg = `${J.parts.doorway(x, '', '')}${plaque(x + 100, 150, 400, IC.ims, 'Pharmacy', 'Medicines · Batch & expiry', true)}
   <rect x="${x + 130}" y="250" width="560" height="320" rx="8" fill="#f8f3ea" stroke="#e8d9c0" stroke-width="4"/>
   ${[0,1,2,3].map(r => shelf(x + 140, 320 + r * 72, 540)).join('')}
   ${J.parts.standing(x + 440, C.pharm, true)}
   ${counter(x + 150, 520, 'PHARMACY')}
   <g transform="translate(${x + 300},500)"><rect width="80" height="50" rx="6" fill="#1f3a36"/><rect x="5" y="5" width="70" height="40" rx="3" fill="url(#scr)"/></g>
   <g class="fx" data-on="bag"><path d="M${x + 560},548 L${x + 610},548 L${x + 604},506 L${x + 566},506Z" fill="#fff" stroke="#c9d8d2" stroke-width="2"/><path d="M${x + 572},506 Q${x + 585},486 ${x + 598},506" stroke="#9fb3ab" stroke-width="3" fill="none"/><image href="${IC.opd}" x="${x + 576}" y="516" width="18" height="18"/></g>`;
  return { svg, w: 780, a: { stand: x + 90, cam: x + 320 } };
};
R.exit = x => {
  const svg = `<rect x="${x}" y="-600" width="1400" height="1360" fill="url(#sky)"/><rect x="${x}" y="760" width="1400" height="400" fill="#e6ece9"/>${Array.from({length:12},(_,i)=>`<rect x="${x+i*120}" y="772" width="2" height="128" fill="#dbe3df"/>`).join('')}
   <rect x="${x - 40}" y="0" width="160" height="760" fill="#fff"/><rect x="${x - 10}" y="440" width="110" height="320" fill="url(#glass)" stroke="#9fc2b5" stroke-width="5"/><rect x="${x - 20}" y="400" width="130" height="30" rx="6" fill="#2d6254"/><text x="${x + 45}" y="421" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">EXIT</text>
   ${tree(x + 400, 1.1)}${tree(x + 900, .9)}<circle cx="${x + 700}" cy="140" r="50" fill="#fff6e2"/>
   ${[[x + 1050, 300], [x + 1200, 380]].map(([bx, h]) => `<rect x="${bx}" y="${FLOOR - h}" width="140" height="${h}" fill="#dcebe5"/>`).join('')}`;
  return { svg, w: 1300, a: { out: x + 560, cam: x + 560 } };
};

/* ---------- world assembly ---------- */
// spec: list of [roomName, opts]; returns {svg, a:{room:{...}}, edge, W}
J.build = function (spec) {
  let x = 0, out = '', a = {}, interior = '', edge = 0, doorX = 0, enter = 0;
  for (const [name, opts, key] of spec) {
    const r = R[name](x, opts);
    a[key || name] = r.a;
    if (name === 'front') { edge = r.a.edge; doorX = r.door; x = edge; out += r.svg; continue; }
    if (name === 'exit') { out += r.svg; x += r.w; continue; }
    interior += R.inside(x, r.w);
    out += r.svg; if (name === 'entry') enter = r.a.in;
    x += r.w;
  }
  return { svg: interior + out, a, edge, doorX, enter, W: x };
};
J.defs = `<defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f0eb"/><stop offset="1" stop-color="#f8fbfa"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d7ebe4"/><stop offset=".5" stop-color="#bfe0d4"/><stop offset="1" stop-color="#d7ebe4"/></linearGradient>
 <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe5dc"/><stop offset="1" stop-color="#eef6f3"/></linearGradient>
 <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c7a69"/><stop offset="1" stop-color="#2d6254"/></linearGradient>
 <pattern id="bars" width="5" height="8" patternUnits="userSpaceOnUse"><rect width="2" height="8" fill="#1f3a36"/><rect x="3" width="1" height="8" fill="#1f3a36"/></pattern>
 <filter id="soft" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#1f3a36" flood-opacity=".12"/></filter>
</defs>`;
})();
