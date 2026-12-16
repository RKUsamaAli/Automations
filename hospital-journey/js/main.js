/* Scroll engine: choose a place, build its world, move the camera and the patient. */
(() => {
const $ = id => document.getElementById(id);
const IC = J.IC, FLOOR = 760;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- choose screen ---------- */
const pic = (kind, bg) => {
  const base = `<rect width="320" height="150" fill="${bg}"/><rect y="128" width="320" height="22" fill="#e2efe9"/>`;
  const open = `<svg class="pic" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet" style="background:${bg}" aria-hidden="true">${base}`;
  if (kind === 'doctor') return `${open}<rect x="96" y="54" width="128" height="74" rx="6" fill="#fff" stroke="#d3e3dc" stroke-width="2"/><rect x="108" y="66" width="42" height="62" rx="3" fill="#cfe5dc"/><rect x="162" y="66" width="50" height="30" rx="3" fill="#e6f2ee"/>
   <rect x="88" y="40" width="144" height="18" rx="4" fill="#2d6254"/><text x="160" y="53" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans">DR. CLINIC</text><circle cx="246" cy="96" r="16" fill="#b9dccd"/><rect x="244" y="104" width="4" height="24" fill="#8a6b4d"/></svg>`;
  if (kind === 'clinic') return `${open}<rect x="62" y="38" width="196" height="90" rx="6" fill="#fff" stroke="#d3e3dc" stroke-width="2"/><rect x="62" y="38" width="196" height="16" rx="6" fill="#2d6254"/>
   ${[80, 128, 176, 224].map(x => `<rect x="${x - 8}" y="62" width="32" height="22" rx="3" fill="#cfe5dc"/>`).join('')}<rect x="140" y="92" width="40" height="36" rx="3" fill="#9fd0bf"/><text x="160" y="50" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans">FAMILY CLINIC</text><circle cx="40" cy="98" r="18" fill="#b9dccd"/><rect x="38" y="108" width="4" height="20" fill="#8a6b4d"/></svg>`;
  return `${open}<rect x="40" y="20" width="240" height="108" rx="6" fill="#fff" stroke="#d3e3dc" stroke-width="2"/><rect x="40" y="20" width="240" height="12" rx="6" fill="#2d6254"/>
   ${[0, 1, 2].map(r => [58, 96, 134, 172, 210, 248].map(x => `<rect x="${x - 8}" y="${40 + r * 22}" width="26" height="14" rx="2" fill="${(x + r) % 3 ? '#cfe5dc' : '#f3dfb8'}"/>`).join('')).join('')}
   <rect x="124" y="104" width="72" height="24" rx="2" fill="#9fd0bf"/><rect x="152" y="2" width="16" height="16" rx="3" fill="#ea4335"/><rect x="158" y="5" width="4" height="10" fill="#fff"/><rect x="155" y="8" width="10" height="4" fill="#fff"/></svg>`;
};
const OPTS = [
  { k: 'doctor', t: 'Single doctor', d: 'One doctor and an assistant. Booking, token, checkup, prescription and reminders.', bg: '#f8f5fd' },
  { k: 'clinic', t: 'Clinic', d: 'A few doctors with a small lab and a pharmacy counter.', bg: '#fef4f3' },
  { k: 'hospital', t: 'Hospital', d: 'Every department, from the front door to discharge.', bg: '#f1f9f5', main: 1 }
];
$('opts').innerHTML = OPTS.map(o => { const p = J.paths[o.k]; return `<button class="opt${o.main ? ' main' : ''}" type="button" data-k="${o.k}">${pic(o.k, o.bg)}<span class="tag">${p.steps(J.build(p.spec).a).length} steps</span><span class="tx"><b>${o.t}</b><span class="d">${o.d}</span><span class="steps">${p.chapters.map(c => `<i>${c[0]}</i>`).join('')}</span><span class="go">Follow the patient \u2192</span></span></button>`; }).join('');

/* ---------- things the patient can hold (hand at 0,0, drawn upright) ---------- */
const HOLD = {
  receipt: { a: -14, f: -68, svg: `<rect x="-6" y="-34" width="28" height="44" rx="2" fill="#fff" stroke="#b8cfc6" stroke-width="1.5"/><rect x="-1" y="-28" width="18" height="2.5" fill="#9fb3ab"/><rect x="-1" y="-23" width="13" height="2.5" fill="#9fb3ab"/><text x="9" y="-9" text-anchor="middle" font-size="12" font-weight="800" fill="#2d6254" class="tok"></text>` },
  paper:   { a: -14, f: -68, svg: `<rect x="-6" y="-38" width="30" height="46" rx="2" fill="#fff" stroke="#b8cfc6" stroke-width="1.5"/><rect x="-1" y="-32" width="20" height="3" fill="#2d6254"/><rect x="-1" y="-25" width="18" height="2" fill="#9fb3ab"/><rect x="-1" y="-20" width="14" height="2" fill="#9fb3ab"/><rect x="-1" y="-15" width="18" height="2" fill="#9fb3ab"/>` },
  phone:   { a: -30, f: -100, svg: `<rect x="-4" y="-40" width="24" height="44" rx="5" fill="#1f3a36"/><rect x="-1" y="-35" width="18" height="33" rx="2" fill="#cfeedd"/><rect x="2" y="-30" width="12" height="5" rx="2" fill="#fff"/><rect x="2" y="-21" width="10" height="5" rx="2" fill="#8fd0bb"/>` },
  bag:     { a: 4, f: -4, svg: `<path d="M-16,8 L16,8 L13,50 L-13,50Z" fill="#fff" stroke="#b8cfc6" stroke-width="2"/><path d="M-8,8 Q0,-6 8,8" stroke="#9fb3ab" stroke-width="3" fill="none"/><image href="${IC.ims}" x="-8" y="20" width="16" height="16"/>` }
};

/* ---------- state ---------- */
const walk = $('walk'), svgEl = $('scene'), story = $('story'), app = $('app');
let P = null, S = [], N = 0, Wd = null, world, els = {};
let vw = innerWidth, vh = innerHeight, shown = -1, px = 0, cam = [0, 0, 1, 0], dist = 0, amp = 0, face = 1, pose = 'stand', holdK = null, flagsKey = '';
const my = d => d.my ?? d.cam[1] * .4 + 690 * .6;
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function build(id) {
  P = J.paths[id]; Wd = J.build(P.spec); S = P.steps(Wd.a); N = S.length;
  const f = new Set();
  S.forEach(s => { (s.set || []).forEach(x => f.add(x)); (s.clear || []).forEach(x => f.delete(x)); s.flags = new Set(f); });
  const c = J.cast[P.patient], E = Wd.edge;
  const coverTrees = [E + 260, E + 900, E + 1500, E + 2200].map((x, i) => `<g transform="translate(${x},${FLOOR}) scale(${i % 2 ? .9 : 1.1})"><rect x="-6" y="-120" width="12" height="120" fill="#a08566"/><circle cx="0" cy="-160" r="58" fill="#b9dccd"/><circle cx="-30" cy="-130" r="38" fill="#a7d1bf"/><circle cx="34" cy="-128" r="34" fill="#c6e3d6"/></g>`).join('');
  const blocks = [[E + 480, 360], [E + 640, 280], [E + 1180, 420], [E + 1340, 300], [E + 1800, 380]].map(([x, h]) => `<rect x="${x}" y="${FLOOR - h}" width="140" height="${h}" fill="#dcebe5"/>${[0, 1, 2, 3, 4, 5].filter(r => r * 48 + 44 < h).map(r => `<rect x="${x + 20}" y="${FLOOR + 30 - h + r * 48}" width="100" height="14" fill="#e9f3ef"/>`).join('')}`).join('');
  svgEl.innerHTML = `${J.defs}<g id="world" font-family="Plus Jakarta Sans, sans-serif">
    <rect x="-3000" y="-800" width="${E + 3000}" height="1560" fill="url(#sky)"/><circle cx="${Wd.doorX - 340}" cy="110" r="60" fill="#fff6e2"/>
    <rect x="-3000" y="760" width="${E + 3000}" height="500" fill="#e6ece9"/>${Array.from({ length: Math.ceil((E + 3000) / 120) }, (_, i) => `<rect x="${-3000 + i * 120}" y="772" width="2" height="128" fill="#dbe3df"/>`).join('')}
    ${Wd.svg}
    <g id="cover"><rect x="${E - 2}" y="-800" width="3200" height="1560" fill="url(#sky)"/><rect x="${E - 2}" y="760" width="3200" height="500" fill="#e6ece9"/>${blocks}${coverTrees}</g>
    <g id="pat">
      <g id="pS"><g id="pSb">${J.person(c, 'p')}</g></g>
      <g id="pT" style="display:none">${J.sitter(c, 'lap')}</g>
      <g id="pL" style="display:none">${J.lier(c)}</g>
    </g></g>`;
  world = $('world');
  els = { pat: $('pat'), pS: $('pS'), pSb: $('pSb'), pT: $('pT'), pL: $('pL'), cover: $('cover'), hold: $('phold'),
    lF: $('plF'), lB: $('plB'), aF: $('paF'), aB: $('paB'), fF: $('pfF'), fB: $('pfB'),
    dL: svgEl.querySelector('.dL'), dR: svgEl.querySelector('.dR'), fx: [...svgEl.querySelectorAll('.fx')] };
  [els.dL, els.dR].forEach(e => { if (e) e.style.transition = reduce ? 'none' : 'transform .7s ease'; });
  shown = -1; holdK = null; flagsKey = ''; px = S[0].at.x; cam = [...S[0].cam, my(S[0])]; dist = 0; amp = 0;
  $('chap').innerHTML = P.chapters.map(([n, k], i) => `<button type="button" data-ch="${i}"><img src="${IC[k]}" alt="">${n}</button>`).join('');
  $('chap').querySelectorAll('button').forEach(b => b.onclick = () => { const i = S.findIndex(s => s.ch === +b.dataset.ch); scrollTo({ top: walk.offsetTop + i * vh, behavior: reduce ? 'auto' : 'smooth' }); });
  svgEl.setAttribute('aria-label', `Illustration: ${P.pname}'s visit to the ${P.name.toLowerCase()}`);
  // after section
  const others = OPTS.filter(o => o.k !== id);
  $('afterH').textContent = `That was the ${P.name.toLowerCase()} path.`;
  $('afterP').textContent = `${P.pname} went from the front door to home with one MR number, and every desk she or he reached already knew what to do. Billing, stores, accounts and staff each get their own film.`.replace(' she or he ', P.patient === 'ahmed' ? ' he ' : ' she ');
  $('road').innerHTML = P.chapters.map(([n, k]) => `<div class="done"><img src="${IC[k]}" alt=""><b>${n}</b><span>In this walk-through</span></div>`).join('') +
    [['Billing & accounts', 'fas'], ['Stores & purchase', 'ims'], ['Staff & payroll', 'hr']].map(([n, k]) => `<div><img src="${IC[k]}" alt=""><b>${n}</b><span>Separate film</span></div>`).join('');
  $('others').innerHTML = others.map(o => `<a class="btn ghost" href="#${o.k}" data-go="${o.k}">Try the ${o.t.toLowerCase()} path</a>`).join('');
  $('others').querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); start(a.dataset.go); });
  size();
}

function size() {
  vw = innerWidth; vh = innerHeight;
  walk.style.height = (N * vh) + 'px';
  svgEl.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
}
const tAt = () => clamp((scrollY - walk.offsetTop) / vh, 0, N - 1);

// where everything should be for scroll position t
function goal(t) {
  const s = Math.min(Math.floor(t), N - 2), a = S[s], b = S[s + 1];
  const f = ease((t - s - .2) / .6);
  const ca = [...a.cam, my(a)], cb = [...b.cam, my(b)];
  const c = ca.map((v, i) => v + (cb[i] - v) * f);
  const ax = a.at.x, bx = b.at.x;
  let x, p, y = FLOOR;
  if (f <= .12) { x = ax; p = a.at.pose; y = a.at.y || FLOOR; }
  else if (f >= .88) { x = bx; p = b.at.pose; y = b.at.y || FLOOR; }
  else { x = ax + (bx - ax) * ease((f - .12) / .76); p = 'stand'; }
  return { c, x, p, y, hold: f < .5 ? a.hold : b.hold, face: f < .5 ? a.face : b.face };
}

function setStory(i) {
  if (i === shown) return; shown = i; const d = S[i];
  story.classList.add('hide'); app.classList.add('hide');
  $('chap').querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === d.ch));
  const on = $('chap').querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  setTimeout(() => {
    if (shown !== i) return;
    story.innerHTML = `<div class="k"><span>${P.chapters[d.ch][0]} \u00b7 ${i + 1} of ${N}</span><em>${d.k}</em></div><h2>${d.h}</h2><p>${d.p}</p>${d.l && d.l.length ? `<ul>${d.l.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${d.end ? `<div class="row"><a class="btn" href="#after" id="nx">See what comes next</a></div>` : ''}`;
    story.classList.remove('hide');
    if (d.app && !(vw < 760 && d.mApp === 0)) { app.innerHTML = d.app; app.classList.remove('hide'); }
    document.documentElement.style.setProperty('--sh', (story.offsetHeight + 22) + 'px');
    const nx = $('nx'); if (nx) nx.onclick = e => { e.preventDefault(); $('after').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  }, shown < 0 ? 0 : 200);
  // scene flags for this step
  const key = [...d.flags].join();
  if (key !== flagsKey) {
    flagsKey = key;
    els.fx.forEach(e => { const v = e.dataset.on ? d.flags.has(e.dataset.on) : !d.flags.has(e.dataset.off); e.style.opacity = v ? 1 : 0; });
  }
}

const rot = (el, deg, cx, cy) => el && el.setAttribute('transform', `rotate(${deg.toFixed(2)} ${cx} ${cy})`);
function setHold(k) {
  if (k === holdK) return; holdK = k;
  const h = HOLD[k], sk = J.cast[P.patient].skin;
  if (!els.hold) return;
  if (!h) { els.hold.innerHTML = ''; return; }
  const tot = h.a + h.f;
  els.hold.innerHTML = `<g transform="translate(0,-104) rotate(${-tot})">${h.svg}<ellipse cx="${k === 'bag' ? 0 : k === 'phone' ? 2 : -3}" cy="${k === 'bag' ? 2 : k === 'phone' ? -2 : 6}" rx="5.5" ry="4.5" fill="${sk}" stroke="${J.sh(sk, -20)}" stroke-width="1"/></g>`;
  const tk = els.hold.querySelector('.tok'); if (tk) tk.textContent = P.id === 'doctor' ? 6 : 14;
}

let last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, .1); last = now;
  if (walk.classList.contains('open') && P) {
    const t = tAt(), g = goal(t), k = reduce ? 1 : 1 - Math.exp(-dt * 6);
    cam = cam.map((v, i) => v + (g.c[i] - v) * k);
    const nx = px + (g.x - px) * k, dx = nx - px; px = nx;
    const moving = Math.abs(g.x - px) > 4;
    dist += Math.abs(dx);
    if (Math.abs(dx) > .3) face = dx > 0 ? 1 : -1; else if (!moving) face = g.face || 1;
    amp += ((moving && !reduce ? 1 : 0) - amp) * Math.min(1, dt * 8);

    const mob = vw < 760, z = cam[2] * (vh / 900) * (mob ? .78 : .92), fx = mob ? .5 : .49, fy = mob ? .3 : .56, cy = mob ? cam[3] : cam[1];
    world.setAttribute('transform', `translate(${vw * fx - cam[0] * z},${vh * fy - cy * z}) scale(${z})`);
    els.cover.style.opacity = clamp((Wd.edge + 520 - cam[0]) / 420);

    // pose: only settle into a seated / lying pose once the patient has arrived
    const p = Math.abs(g.x - px) < 8 ? g.p : 'stand';
    if (p !== pose) { pose = p; els.pS.style.display = p === 'stand' ? '' : 'none'; els.pT.style.display = p === 'sit' ? '' : 'none'; els.pL.style.display = p === 'lie' ? '' : 'none'; }
    const y = p === 'stand' ? FLOOR : g.y;
    els.pat.setAttribute('transform', `translate(${px.toFixed(1)},${y})`);
    // hidden while passing through the front doors
    const D = Wd.doorX, inn = Wd.enter;
    els.pat.style.opacity = px < D + 20 ? 1 : px > inn - 40 ? clamp((px - (inn - 40)) / 40) : clamp((D + 60 - px) / 40);
    const open = clamp(1.6 - Math.abs(px - D) / 160);
    if (els.dL) { els.dL.style.transform = `translateX(${-open * 112}px)`; els.dR.style.transform = `translateX(${open * 112}px)`; }

    // walk cycle, driven by distance so the feet do not slide
    if (p === 'stand') {
      const ph = dist / 42, sw = Math.sin(ph) * 24 * amp, th = Math.abs(sw) * Math.PI / 180;
      els.pS.setAttribute('transform', face < 0 ? 'scale(-1,1)' : '');
      els.pSb.setAttribute('transform', `translate(0,${(100 * (1 - Math.cos(th))).toFixed(2)})`);
      rot(els.lF, sw, 0, -100); rot(els.lB, -sw, 0, -100);
      const hk = g.hold && HOLD[g.hold] ? g.hold : null; setHold(hk);
      if (hk) { rot(els.aF, HOLD[hk].a, 0, -178); rot(els.fF, HOLD[hk].f, 0, -142); }
      else { rot(els.aF, -sw * .75, 0, -178); rot(els.fF, -6 - Math.max(0, sw) * .5, 0, -142); }
      rot(els.aB, sw * .75, 0, -178); rot(els.fB, -6 - Math.max(0, -sw) * .5, 0, -142);
    }
    setStory(Math.round(t));
    $('prog').style.width = (t / (N - 1) * 100) + '%';
  }
  requestAnimationFrame(frame);
}

function start(id, jump) {
  build(id);
  walk.classList.add('open'); $('after').hidden = false;
  history.replaceState(null, '', '#' + id);
  requestAnimationFrame(() => scrollTo({ top: walk.offsetTop, behavior: reduce || jump ? 'auto' : 'smooth' }));
}
document.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => start(b.dataset.k)));
$('again').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
addEventListener('resize', () => { if (P) size(); });
const h = location.hash.slice(1);
if (J.paths[h]) setTimeout(() => start(h, 1), 30);
requestAnimationFrame(frame);
})();
