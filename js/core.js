/* Helpers, icons, saved state, router. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = {
  home: 'M4 11l8-7 8 7v9h-6v-6h-4v6H4z', learn: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', styles: 'M12 3a9 9 0 1 0 0 18c1.6 0 2-1 1.6-2.200-.5-1.500.4-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01',
  studio: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', practice: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2M9 2h6', play: 'M5 8h14v12H5zM5 8l3-5h8l3 5M9 13h.01M15 13h.01M12 16h.01', art: 'M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15.500 8.500h.01', progress: 'M4 20V10M10 20V4M16 20v-7M21 20H3', more: 'M5 12h.01M12 12h.01M19 12h.01',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4', sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500', check: 'M5 12.500l4.500 4.500L19 7.500', x: 'M6 6l12 12M18 6L6 18', back: 'M14 6l-6 6 6 6', next: 'M10 6l6 6-6 6', lr: 'M9 7l-5 5 5 5M15 7l5 5-5 5', dice: 'M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01', heart: 'M12 20C5 15 3 11.500 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3-2 6.500-9 11.500z', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', plus: 'M12 5v14M5 12h14', up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', redo: 'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3', save: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', out: 'M12 15V4M8 8l4-4 4 4M5 14v6h14v-6', image: 'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5', grid: 'M4 4h16v16H4zM9.300 4v16M14.700 4v16M4 9.300h16M4 14.700h16', flip: 'M12 3v18M9 7L3 17h6zM15 7l6 10h-6z', eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', eyeoff: 'M4 4l16 16M9 6c5-2 10 1 12.500 6-.7 1.300-1.600 2.500-2.700 3.500M6 8c-1.500 1-2.700 2.400-3.500 4 2 4 5.500 6.500 9.500 6.500 1.300 0 2.500-.2 3.600-.7', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', coach: 'M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5',
  brush: 'M20 4L10 14M10 14c-2-1-4 0-4.500 2S4 19 3 19.500c3 1.500 7 1 8-1.500.6-1.600 0-3-1-4z', eraser: 'M8 19l-4-4L14 5l5 5-9 9zM9 10l5 5M8 19h12', smudge: 'M9 20c-3-2-4-5-4-8l2-1 2 3V5a1.500 1.500 0 0 1 3 0v6l5 1c2 .5 2 2 1.500 4L17 20z', fill: 'M11 4l8 8-7 7-8-8zM8 7L6 5M20 16c1.300 2 1.300 4 0 4s-1.300-2 0-4z', pick: 'M14 6l4 4M12 8l5-5 4 4-5 5M13 9l-8 8-1 3 3-1 8-8', move: 'M12 3v18M3 12h18M12 3L9.500 5.500M12 3l2.500 2.500M12 21l-2.500-2.500M12 21l2.500-2.500M3 12l2.500-2.500M3 12l2.500 2.500M21 12l-2.500-2.500M21 12l-2.500 2.500', hand: 'M8 12V6a1.500 1.500 0 0 1 3 0v4V4.500a1.500 1.500 0 0 1 3 0V10V6a1.500 1.500 0 0 1 3 0v8c0 4-2 6.500-5.500 6.500S6.500 19 5 15.500L4 13c1-1.300 2.700-1 4 1z', line: 'M5 19L19 5', rect: 'M4 6h16v12H4z', oval: 'M12 18c5 0 8-2.700 8-6s-3-6-8-6-8 2.700-8 6 3 6 8 6z', sym: 'M12 3v18M8 8c-3 1-4 3-4 5s2 3 4 3M16 8c3 1 4 3 4 5s-2 3-4 3', fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', copy: 'M8 8h12v12H8zM16 8V4H4v12h4', merge: 'M12 4v10M7 10l5 5 5-5M5 20h14', panel: 'M4 6h16M4 12h16M4 18h16', timer: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2M9 2h6'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayNo = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); };
const weekNo = () => Math.floor((dayNo() + 3) / 7);
const when = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pick = (a, r = Math.random()) => a[Math.floor(r * a.length)];
let _tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(_tt); _tt = setTimeout(() => t.classList.remove('on'), 2800); }

/* modal: resolves nothing, content brings its own data-act buttons */
let _mf; function modal(html, xl) { _mf = _mf || document.activeElement; $('#modal').innerHTML = `<div class="box ${xl ? 'xl' : ''}" role="dialog" aria-modal="true">${html}</div>`; $('#modal').hidden = false; ($('#modal [autofocus]') || $('#modal button,#modal input'))?.focus(); hydrate($('#modal')); }
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; _mf?.focus?.(); _mf = null; }
const mhead = (t, sub = '') => `<div class="row nw" style="align-items:start"><div><h2>${t}</h2>${sub ? `<p class="mute" style="margin-top:6px">${sub}</p>` : ''}</div><button class="ib sp" data-act="close" aria-label="Close">${ic('x')}</button></div>`;
$('#modal').addEventListener('pointerdown', e => { if (e.target.id === 'modal' && !$('#modal .hold')) closeModal(); });

/* ---- all lessons in one place ---- */
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const LESSONS = [...BEGINNER, ...INTERMEDIATE, ...ADVANCED, ...ACADEMY];
const LMAP = Object.fromEntries(LESSONS.map(l => [l.id, l]));
const TRACK = { core: LESSONS.filter(l => !l.ac), ac: LESSONS.filter(l => l.ac) };
const SKILLS = ['Line', 'Form', 'Perspective', 'Proportion', 'Anatomy', 'Faces', 'Light', 'Colour', 'Texture', 'Composition', 'Character', 'Story'];

/* ---- saved state: written to this device first, then online ---- */
const FRESH = () => ({ v: 1, level: null, goal: '', name: '', done: {}, sec: {}, recent: [], path: [], favs: [], mins: {}, skill: {}, prac: [], adj: {}, proj: {}, week: {}, colls: [], notes: [], pal: [], ts: 0 });
let S = FRESH(), ART = [], USER = { id: 'guest', guest: true };
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }, del(k) { try { localStorage.removeItem(k); } catch { } } };
const stKey = (u = USER.id) => 'sda:state:' + u;
function save() { S.ts = Date.now(); LS.set(stKey(), S); Cloud.pushState(); }
function mergeState(a, z) { // newest wins for simple values; everything earned is kept from both
  if (!a) return z; if (!z) return a; const [o, n] = a.ts > z.ts ? [z, a] : [a, z], m = { ...FRESH(), ...o, ...n };
  for (const f of ['done', 'sec', 'proj', 'week', 'adj']) m[f] = { ...o[f], ...n[f] };
  for (const f of ['mins', 'skill']) { m[f] = { ...o[f] }; for (const q in n[f]) m[f][q] = Math.max(n[f][q], m[f][q] || 0); }
  for (const f of ['prac', 'notes']) m[f] = [...new Map([...(o[f] || []), ...(n[f] || [])].map(x => [x.id, x])).values()].sort((x, y) => x.d - y.d).slice(-400);
  return m;
}
const lvl = () => S.level ?? 0;
const isDone = id => !!S.done[id];
function addTime(ms, skill) { const d = dayKey(); S.mins[d] = (S.mins[d] || 0) + ms / 6e4; if (skill) S.skill[skill] = (S.skill[skill] || 0) + ms / 6e4 / 5; save(); }
function addSkill(s, n = 1) { if (SKILLS.includes(s)) S.skill[s] = (S.skill[s] || 0) + n; }
function touch(id) { S.recent = [id, ...S.recent.filter(x => x !== id)].slice(0, 8); save(); }
function weak() { // topics the coach has flagged most in the last critiques
  const c = {}; S.notes.slice(-24).forEach(n => c[n.t] = (c[n.t] || 0) + 1); return Object.entries(c).sort((a, z) => z[1] - a[1]).map(x => x[0]);
}
function recommend(n = 3) { // your path first, then flagged weaknesses, then the logical order from your level
  const out = [], add = l => { if (l && !isDone(l.id) && !out.includes(l)) out.push(l); };
  S.path.forEach(i => add(LMAP[i])); const L = lvl();
  weak().slice(0, 2).forEach(t => add(LESSONS.find(l => l.sk === t && l.lv <= L + 1 && l.lv >= L - 1 && !isDone(l.id))));
  const core = TRACK.core.filter(l => l.lv >= L), ac = TRACK.ac.filter(l => l.lv >= L); let i = 0;
  while (out.length < n && i < 40) { add(core[i]); if (i % 2) add(ac[i >> 1]); i++; } LESSONS.forEach(l => out.length < n && add(l)); return out.slice(0, n);
}
const current = () => LMAP[S.recent.find(i => LMAP[i] && !isDone(i))] || recommend(1)[0];

/* ---- IndexedDB for drawings ---- */
const DB = { mem: {}, async open() { const n = 'sda-' + USER.id; if (this.n === n) return this.d; this.n = n; this.mem = {}; this.d = await new Promise(r => { try { const q = indexedDB.open(n, 1); q.onupgradeneeded = () => { q.result.createObjectStore('meta'); q.result.createObjectStore('blob'); }; q.onsuccess = () => r(q.result); q.onerror = q.onblocked = () => r(null); } catch { r(null); } }); return this.d; },
  async op(s, m, f) { const d = await this.open(); if (!d) return null; return new Promise((r, j) => { const t = d.transaction(s, m), q = f(t.objectStore(s)); t.oncomplete = () => r(q.result); t.onerror = t.onabort = () => j(t.error || new Error('Storage is full')); }); },
  async get(s, k) { await this.open(); return this.d ? this.op(s, 'readonly', o => o.get(k)) : this.mem[s + k]; }, async set(s, k, v) { await this.open(); return this.d ? this.op(s, 'readwrite', o => o.put(v, k)) : (this.mem[s + k] = v); },
  async del(s, k) { await this.open(); return this.d ? this.op(s, 'readwrite', o => o.delete(k)) : delete this.mem[s + k]; }, async all(s) { await this.open(); return this.d ? this.op(s, 'readonly', o => o.getAll()) : Object.entries(this.mem).filter(e => e[0].startsWith(s)).map(e => e[1]); } };
const URLS = {};
async function artURL(id, f = 'thumb') { const q = id + '/' + f; if (URLS[q]) return URLS[q]; let bl = await DB.get('blob', q).catch(() => null); if (!bl) { bl = await Cloud.file(id, f); if (bl) DB.set('blob', q, bl).catch(() => { }); } return bl ? (URLS[q] = URL.createObjectURL(bl)) : ''; }
function hydrate(el) { $$('img[data-art]', el).forEach(async i => { const u = await artURL(i.dataset.art, i.dataset.f || 'thumb'); if (u) i.src = u; else i.alt = 'Picture not on this device yet'; }); }
const artShow = () => ART.filter(a => !a.gone).sort((a, z) => z.d - a.d);
async function putArt(m, files) { m.d2 = Date.now(); m.dirty = 1; for (const f in files || {}) { await DB.set('blob', m.id + '/' + f, files[f]); if (URLS[m.id + '/' + f]) { URL.revokeObjectURL(URLS[m.id + '/' + f]); delete URLS[m.id + '/' + f]; } } if (files) { m.files = Object.keys(files); m.d2f = m.d2; } await DB.set('meta', m.id, m); const i = ART.findIndex(a => a.id === m.id); i < 0 ? ART.push(m) : ART[i] = m; Cloud.pushArt(); }

/* ---- router and events ---- */
const VIEW = {}, MOUNT = {}, ACT = {}, INPUT = {};
let ROUTE = ['home', ''];
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  if ($('#app').hidden) return; const h = decodeURIComponent(location.hash.slice(1)) || 'home', i = h.indexOf('-'); let v = i < 0 ? h : h.slice(0, i), a = i < 0 ? '' : h.slice(i + 1);
  if (!VIEW[v] && v !== 'studio') { v = 'home'; a = ''; } ROUTE = [v, a]; closeModal(); drawRail();
  $('#studio').hidden = v !== 'studio'; document.body.style.overflow = v === 'studio' ? 'hidden' : '';
  if (v === 'studio') { Studio.show(); document.title = "Studio | Spencer's Drawing Aid"; return; }
  render(); window.scrollTo(0, 0); $('#main').focus({ preventScroll: true });
}
function render() { const [v, a] = ROUTE; if (v === 'studio') return; MOUNT.off?.(); MOUNT.off = null; $('#main').innerHTML = `<div class="page">${VIEW.top()}${VIEW[v](a)}</div>`; MOUNT[v]?.(a); hydrate($('#main')); wipes(); const t = $('#main h1')?.textContent; document.title = (t && v !== 'home' ? t + ' | ' : '') + "Spencer's Drawing Aid"; }
addEventListener('hashchange', route);
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (t && !t.disabled) { if (t.tagName === 'A') e.preventDefault(); ACT[t.dataset.act]?.(t.dataset.x, t, e); } });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.in) INPUT[t.dataset.in]?.(t.value, t); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden && !$('#modal .hold')) closeModal(); });
ACT.go = x => go(x); ACT.close = () => closeModal();
const NAV = [['home', 'Home', 'home'], ['learn', 'Learn', 'learn'], ['styles', 'Art styles', 'styles', 1], ['studio', 'Studio', 'studio'], ['practice', 'Practice', 'practice'], ['play', 'Playground', 'play', 1], ['art', 'My art', 'art'], ['progress', 'Progress', 'progress', 1]];
const SECT = { lesson: 'learn', style: 'styles', project: 'learn', academy: 'learn', account: '' };
function drawRail() { const c = SECT[ROUTE[0]] ?? ROUTE[0]; $('#rail').innerHTML = `<div class="brand"><img src="icon.svg" alt=""><span>Spencer's Drawing Aid</span></div>` + NAV.map(n => `<a href="#${n[0]}" class="${n[3] ? 'x' : ''}" ${c === n[0] ? 'aria-current="page"' : ''}>${ic(n[2])}<span>${n[1] === 'Playground' ? '<span>Play</span><span class="lg">ground</span>' : n[1]}</span></a>`).join('') + `<a href="#more" class="more" data-act="more">${ic('more')}<span>More</span></a><div class="foot"><div class="sync" id="sync"></div><a href="#account" ${ROUTE[0] === 'account' ? 'aria-current="page"' : ''}>${ic('user')}<span>Account</span></a></div>`; Cloud.badge(); }
ACT.more = () => modal(mhead('More') + `<div class="list">${[...NAV.filter(n => n[3]), ['account', 'Account', 'user']].map(n => `<button class="row nw" style="min-height:54px;width:100%" data-act="go" data-x="${n[0]}">${ic(n[2])}<b>${n[1]}</b></button>`).join('')}</div>`);
ACT.theme = () => { const r = document.documentElement, d = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; r.dataset.theme = d ? 'light' : 'dark'; try { localStorage.setItem('sda:theme', r.dataset.theme); } catch { } $('meta[name=theme-color]').content = d ? '#f5f4f1' : '#1a1918'; };

/* draggable construction-to-finish reveal */
const wipe = (under, over, x = 44) => `<div class="wipe" style="--x:${x}%">${over}<div class="under">${under}</div><div class="hdl" tabindex="0" role="slider" aria-label="Reveal the construction drawing" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${x}">${ic('lr')}</div></div>`;
function wipes() { $$('.wipe:not([data-on])').forEach(w => { w.dataset.on = 1; const h = $('.hdl', w), set = v => { v = clamp(v, 4, 96); w.style.setProperty('--x', v + '%'); h.setAttribute('aria-valuenow', Math.round(v)); }; const mv = e => { const b = w.getBoundingClientRect(); set((e.clientX - b.left) / b.width * 100); }; h.onpointerdown = e => { h.setPointerCapture(e.pointerId); h.onpointermove = mv; e.preventDefault(); }; h.onpointerup = h.onpointercancel = () => h.onpointermove = null; w.onclick = mv; h.onkeydown = e => { const d = { ArrowLeft: -4, ArrowRight: 4 }[e.key]; if (d) { set(+h.getAttribute('aria-valuenow') + d); e.preventDefault(); } }; }); }
