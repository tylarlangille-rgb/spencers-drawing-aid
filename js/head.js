/* Parametric cartoon-realistic portrait engine.
   head({...}) returns an SVG string. The same skull is drawn as construction, line, flat, cel, ink or full render,
   so lessons can show one face moving through every stage. */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const n1 = v => Math.round(v * 10) / 10;

const SKIN = {
  porcelain: { hi: '#fff1e6', b: '#f6d2bb', s: '#d59a88', d: '#8c5058', bl: '#ec8f86', lip: '#cc6a6c' },
  peach: { hi: '#ffe6cf', b: '#efbd98', s: '#c5806a', d: '#7f4243', bl: '#e57a68', lip: '#bd5a55' },
  olive: { hi: '#f7dcb4', b: '#d9a878', s: '#a66c51', d: '#663a35', bl: '#cf6f55', lip: '#a8504a' },
  tan: { hi: '#f3c596', b: '#c98a5c', s: '#8f543e', d: '#54292a', bl: '#bf5e46', lip: '#97443f' },
  brown: { hi: '#dda074', b: '#a0643f', s: '#66372c', d: '#361a1f', bl: '#9c4637', lip: '#823b3a' },
  deep: { hi: '#b77d5c', b: '#6f412d', s: '#432420', d: '#211118', bl: '#7d352f', lip: '#6d3135' },
  teal: { hi: '#c8efe0', b: '#7cc0b0', s: '#3f7f85', d: '#1f4258', bl: '#6f9bb0', lip: '#3f7488' }
};
const HAIR = {
  black: { b: '#26222a', s: '#121017', h: '#6c6f8c' }, brown: { b: '#4d2f24', s: '#251414', h: '#a86d48' },
  chestnut: { b: '#74402a', s: '#3a1b18', h: '#d58d58' }, copper: { b: '#b4532a', s: '#64261d', h: '#f3a05e' },
  blonde: { b: '#cf9f5c', s: '#80542f', h: '#fbe0a4' }, silver: { b: '#b3b4bc', s: '#686a7a', h: '#f6f6fa' },
  rose: { b: '#c8627a', s: '#702f4c', h: '#ffb3b8' }, blue: { b: '#2f5d8f', s: '#172c50', h: '#86c4ee' }
};
let _hid = 0;

function head(opt = {}) {
  const o = { st: .6, skin: 'tan', hair: 'waves', hc: 'brown', iris: '#7a4a24', mode: 'full', bg: null, top: '#d9d4ca', eyes: 1, jaw: 1, nose: 1, lips: 1, tilt: -3,
    brow: 0, anger: 0, smile: .25, open: 0, lid: 0, gaze: 0, freckles: 0, beard: 0, glasses: 0, ears: 0, seed: 3, den: 1, warm: null, cool: '#8db6e0', flip: 0, vb: '0 0 400 480', shadow: 1, ring: 0, cls: '', ...opt };
  const id = 'h' + (++_hid), s = o.st, R = rng(o.seed + 11);
  const K = typeof o.skin === 'string' ? SKIN[o.skin] : o.skin, H = typeof o.hc === 'string' ? HAIR[o.hc] : o.hc;
  const soft = o.mode === 'full', inked = o.mode === 'ink', cel = o.mode === 'cel', line = o.mode === 'line', flat = o.mode === 'flat';
  const cx = 200, topY = 72, eyeY = lerp(214, 234, s), browY = eyeY - lerp(27, 41, s) - o.brow * 9, noseY = lerp(268, 279, s), mouthY = lerp(303, 311, s), chinY = lerp(356, 353, s);
  const hw = lerp(84, 98, s), jw = lerp(69, 66, s) * o.jaw, cw = lerp(32, 20, s) * (.4 + .6 * o.jaw);
  const ex = lerp(37, 45, s), ew = lerp(18, 29, s) * o.eyes, eh = lerp(8.5, 21, s) * o.eyes * (1 - .72 * o.lid), ir = lerp(9.5, 18.5, s) * o.eyes;
  const nw = lerp(18, 13, s) * o.nose, mw = lerp(27, 25, s) * o.lips * (1 + Math.max(0, o.smile) * .22), sm = o.smile;
  const f = n1, defs = [], out = [];
  const blur = {};
  const B = v => { v = f(v); if (!blur[v]) { blur[v] = 1; defs.push(`<filter id="${id}b${String(v).replace('.', '_')}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${v}"/></filter>`); } return `filter="url(#${id}b${String(v).replace('.', '_')})"`; };
  const p = (d, fill, op = 1, bl = 0, ex = '') => `<path d="${d}" fill="${fill}"${op < 1 ? ` opacity="${f(op * 100) / 100}"` : ''} ${bl && soft ? B(bl) : ''} ${ex}/>`;
  const el = (x, y, rx, ry, fill, op = 1, bl = 0, ex = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${op < 1 ? ` opacity="${op}"` : ''} ${bl && soft ? B(bl) : ''} ${ex}/>`;
  const st = (d, c, w = 2, op = 1, bl = 0, ex = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${f(op * 100) / 100}"` : ''} ${bl && soft ? B(bl) : ''} ${ex}/>`;
  const INK = (line || o.mode === 'con') ? 'var(--fi)' : inked ? '#17151a' : K.d;
  const rg = (name, x, y, r, stops, fx = x, fy = y) => { defs.push(`<radialGradient id="${id}${name}" gradientUnits="userSpaceOnUse" cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fx="${f(fx)}" fy="${f(fy)}">${stops.map(q => `<stop offset="${q[0]}" stop-color="${q[1]}"${q[2] != null ? ` stop-opacity="${q[2]}"` : ''}/>`).join('')}</radialGradient>`); return `url(#${id}${name})`; };
  const lg = (name, x1, y1, x2, y2, stops) => { defs.push(`<linearGradient id="${id}${name}" gradientUnits="userSpaceOnUse" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}">${stops.map(q => `<stop offset="${q[0]}" stop-color="${q[1]}"${q[2] != null ? ` stop-opacity="${q[2]}"` : ''}/>`).join('')}</linearGradient>`); return `url(#${id}${name})`; };

  /* ---------- silhouettes ---------- */
  const jy = lerp(298, 300, s);
  const face = `M${f(cx - hw)} ${f(eyeY - 34)}C${f(cx - hw - 3)} ${f(eyeY + 24)} ${f(cx - hw + 5)} ${f(jy - 22)} ${f(cx - jw)} ${f(jy)}C${f(cx - jw + 9)} ${f(jy + 22)} ${f(cx - cw - 16)} ${f(chinY)} ${cx} ${f(chinY)}C${f(cx + cw + 16)} ${f(chinY)} ${f(cx + jw - 9)} ${f(jy + 22)} ${f(cx + jw)} ${f(jy)}C${f(cx + hw - 5)} ${f(jy - 22)} ${f(cx + hw + 3)} ${f(eyeY + 24)} ${f(cx + hw)} ${f(eyeY - 34)}C${f(cx + hw - 2)} ${f(topY + 48)} ${f(cx + 62)} ${topY} ${cx} ${topY}C${f(cx - 62)} ${topY} ${f(cx - hw + 2)} ${f(topY + 48)} ${f(cx - hw)} ${f(eyeY - 34)}Z`;
  const nk = lerp(45, 34, s);
  const neck = `M${f(cx - nk)} 290C${f(cx - nk + 2)} 350 ${f(cx - nk)} 380 ${f(cx - nk - 26)} 398C${f(cx - 60)} 440 ${f(cx + 60)} 440 ${f(cx + nk + 26)} 398C${f(cx + nk)} 380 ${f(cx + nk - 2)} 350 ${f(cx + nk)} 290Z`;
  const sw = lerp(168, 140, s);
  const body = `M${f(cx - nk - 16)} 393C${f(cx - nk - 52)} 408 ${f(cx - sw)} 414 ${f(cx - sw - 16)} 500L${f(cx + sw + 16)} 500C${f(cx + sw)} 414 ${f(cx + nk + 52)} 408 ${f(cx + nk + 16)} 393C${f(cx + 34)} 430 ${f(cx - 34)} 430 ${f(cx - nk - 16)} 393Z`;
  defs.push(`<clipPath id="${id}f"><path d="${face}"/></clipPath><clipPath id="${id}n"><path d="${neck}"/></clipPath><clipPath id="${id}t"><path d="${body}"/></clipPath>`);

  /* ---------- hair ---------- */
  const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  const cub = c => `M${f(c[0])} ${f(c[1])}C${f(c[2])} ${f(c[3])} ${f(c[4])} ${f(c[5])} ${f(c[6])} ${f(c[7])}`;
  const lock = (a, b) => `${cub(a)}L${f(b[6])} ${f(b[7])}C${f(b[4])} ${f(b[5])} ${f(b[2])} ${f(b[3])} ${f(b[0])} ${f(b[1])}Z`;
  const sub = (c, t0, t1) => { const q = (t, i) => { const u = 1 - t; return u * u * u * c[i] + 3 * u * u * t * c[i + 2] + 3 * u * t * t * c[i + 4] + t * t * t * c[i + 6]; }, dq = (t, i) => { const u = 1 - t; return 3 * u * u * (c[i + 2] - c[i]) + 6 * u * t * (c[i + 4] - c[i + 2]) + 3 * t * t * (c[i + 6] - c[i + 4]); }, k = (t1 - t0) / 3; return [q(t0, 0), q(t0, 1), q(t0, 0) + dq(t0, 0) * k, q(t0, 1) + dq(t0, 1) * k, q(t1, 0) - dq(t1, 0) * k, q(t1, 1) - dq(t1, 1) * k, q(t1, 0), q(t1, 1)]; };
  const L = cx - hw, Rr = cx + hw, px = cx - 20;
  let back = '', front = [], curls = null, showEar = 0;
  const hs = o.hair;
  if (hs === 'waves' || hs === 'long') {
    const w = hs === 'waves' ? 1 : .35;
    back = `M${f(L - 26)} 190C${f(L - 60)} 280 ${f(L - 40)} 380 ${f(L - 34)} 438C${f(cx - 60)} 462 ${f(cx + 60)} 462 ${f(Rr + 36)} 440C${f(Rr + 44)} 380 ${f(Rr + 60)} 280 ${f(Rr + 26)} 190Z`;
    front = [
      [[L + 6, 190, L - 8, 290, L + 20 * w, 344, L - 2, 424], [L - 30, 190, L - 46, 296, L - 4 * w - 26, 356, L - 44, 440], .15],
      [[Rr - 6, 190, Rr + 8, 290, Rr - 20 * w, 344, Rr + 4, 424], [Rr + 30, 190, Rr + 46, 296, Rr + 4 * w + 26, 356, Rr + 46, 440], .6],
      [[px, 104, cx + 48, 100, Rr - 4, 176, Rr + 30, 372], [px, 48, cx + 96, 26, Rr + 50, 120, Rr + 37, 372], .42],
      [[px, 104, cx - 56, 106, L + 8, 176, L - 26, 372], [px, 48, cx - 96, 36, L - 48, 124, L - 34, 372], 0]
    ];
  } else if (hs === 'bob') {
    back = `M${f(L - 18)} 180C${f(L - 34)} 250 ${f(L - 26)} 310 ${f(L - 8)} 336L${f(Rr + 8)} 336C${f(Rr + 26)} 310 ${f(Rr + 34)} 250 ${f(Rr + 18)} 180Z`;
    front = [
      [[Rr - 5, 210, Rr + 2, 262, Rr - 6, 300, Rr - 34, 338], [Rr + 33, 210, Rr + 40, 280, Rr + 30, 336, Rr - 14, 352], .6],
      [[L + 5, 210, L - 2, 262, L + 6, 300, L + 34, 338], [L - 33, 210, L - 40, 280, L - 30, 336, L + 14, 352], .1],
      [[px + 40, 60, cx + 70, 70, Rr - 4, 130, Rr - 5, 214], [px, 44, cx + 82, 36, Rr + 38, 118, Rr + 33, 214], .4],
      [[px + 40, 60, cx - 30, 74, L + 10, 130, L + 5, 214], [px, 44, cx - 84, 40, L - 36, 120, L - 33, 214], 0],
      [[cx - 12, 58, cx - 46, 90, L + 24, 134, L + 14, 186], [cx + 26, 52, cx - 4, 96, cx - 34, 140, cx - 46, 182], .08],
      [[cx - 6, 54, cx - 10, 100, cx - 34, 140, cx - 46, 182], [cx + 54, 56, cx + 40, 110, cx + 34, 140, cx + 22, 184], .2],
      [[cx + 16, 52, cx + 36, 90, cx + 30, 140, cx + 20, 184], [cx + 76, 74, Rr - 16, 116, Rr - 12, 150, Rr - 14, 190], .34]
    ];
  } else if (hs === 'short') {
    showEar = 1;
    front = [
      [[Rr - 10, 146, Rr - 4, 166, Rr - 4, 186, Rr - 8, 214], [Rr + 10, 120, Rr + 16, 160, Rr + 12, 190, Rr + 1, 216], .62],
      [[L + 10, 146, L + 4, 166, L + 4, 186, L + 8, 214], [L - 10, 120, L - 16, 160, L - 12, 190, L - 1, 216], .15],
      [[L + 14, 158, L + 14, 128, L + 30, 116, cx - 30, 112], [L - 12, 150, L - 20, 78, L + 30, 44, cx - 24, 48], 0],
      [[cx + 62, 118, cx + 74, 126, Rr - 14, 136, Rr - 9, 160], [cx + 30, 40, cx + 74, 44, Rr + 20, 80, Rr + 12, 156], .55],
      [[L + 22, 124, cx - 58, 104, cx - 26, 102, cx + 6, 116], [L - 4, 92, L + 28, 26, cx - 26, 18, cx + 28, 40], .04],
      [[cx - 30, 112, cx + 6, 98, cx + 40, 106, cx + 66, 124], [cx - 48, 30, cx + 6, 6, cx + 66, 20, cx + 94, 74], .2]
    ];
  } else if (hs === 'bun') {
    showEar = 1;
    back = `M${cx - 40} 52C${cx - 56} 8 ${cx - 30} -14 ${cx + 6} -14C${cx + 44} -14 ${cx + 60} 14 ${cx + 42} 52Z`;
    front = [
      [[cx - 36, 48, cx - 46, 16, cx - 14, -6, cx + 14, 2], [cx + 36, 52, cx + 48, 24, cx + 34, 2, cx + 14, 2], .3],
      [[cx, 104, cx + 46, 106, Rr - 14, 138, Rr - 5, 200], [cx + 6, 40, cx + 74, 44, Rr + 18, 96, Rr + 4, 204], .45],
      [[cx + 2, 104, cx - 46, 106, L + 14, 138, L + 5, 200], [cx + 4, 40, cx - 70, 44, L - 18, 96, L - 4, 204], 0],
      [[L + 7, 180, L + 2, 214, L + 12, 250, L + 4, 286], [L + 1, 180, L - 8, 214, L + 4, 252, L + 4, 286], .1]
    ];
  } else if (hs === 'curly') {
    curls = []; const N = 46;
    for (let i = 0; i < N; i++) { const a = Math.PI * (1.02 + .96 * (i / (N - 1))) + (R() - .5) * .1, layer = i % 3, rad = [1, .84, 1.14][layer]; curls.push([cx + Math.cos(a) * (hw + 14) * rad, 190 + Math.sin(a) * 112 * rad, 20 + R() * 12, i / N]); }
    for (let i = 0; i < 16; i++) { const d = i % 2 ? 1 : -1, q = (i >> 1) / 7; curls.push([cx + d * (hw + 10 + R() * 18), 186 + q * 122, 17 + R() * 10, d > 0 ? .85 : .1]); }
    back = `M${f(L - 6)} 330C${f(L - 60)} 300 ${f(L - 60)} 60 ${cx} 52C${f(Rr + 60)} 60 ${f(Rr + 60)} 300 ${f(Rr + 6)} 330Z`;
  } else if (hs === 'buzz') {
    showEar = 1;
    front = [[[L + 5, 190, L + 8, 130, cx - 60, 108, cx, 110], [L - 3, 190, L - 8, 96, cx - 60, 62, cx, 63], 0], [[cx, 110, cx + 60, 108, Rr - 8, 130, Rr - 5, 190], [cx, 63, cx + 60, 62, Rr + 8, 96, Rr + 3, 190], .5]];
  } else if (hs === 'spiky') {
    showEar = 0;
    const tip = [[-104, 214], [-122, 150], [-112, 82], [-70, 30], [-14, 6], [48, 12], [96, 50], [122, 108], [118, 178], [100, 222]];
    front = [];
    for (let i = 0; i < tip.length - 1; i++) { const q = i / (tip.length - 2), a = Math.PI * (1.04 + .92 * q), a2 = Math.PI * (1.04 + .92 * Math.min(1, q + .34)), x = cx + Math.cos(a) * hw * .8, y = 176 + Math.sin(a) * 72, x2 = cx + Math.cos(a2) * hw * .8, y2 = 176 + Math.sin(a2) * 72, t = [cx + tip[i][0], tip[i][1]]; front.push([[x, y + 8, lerp(x, t[0], .4), lerp(y, t[1], .4) + 6, lerp(x, t[0], .8), lerp(y, t[1], .8), t[0], t[1]], [x2, y2 + 8, lerp(x2, t[0], .3), lerp(y2, t[1], .3), lerp(x2, t[0], .7) + 6, lerp(y2, t[1], .7), t[0], t[1]], q * .6]); }
    [[-60, 196, -30, 100], [-24, 190, 4, 96], [16, 196, 34, 100], [58, 200, 66, 112]].forEach((q, i) => front.push([[cx + q[2] - 34, q[3], cx + q[2] - 30, q[3] + 34, cx + q[0] - 4, q[1] - 34, cx + q[0], q[1]], [cx + q[2] + 22, q[3], cx + q[2] + 18, q[3] + 30, cx + q[0] + 20, q[1] - 34, cx + q[0], q[1]], .1 + i * .13]));
    front.push([[L + 10, 180, L + 20, 130, cx - 50, 100, cx, 100], [L - 6, 180, L, 90, cx - 60, 60, cx, 58], .05], [[cx, 100, cx + 50, 100, Rr - 20, 130, Rr - 10, 180], [cx, 58, cx + 60, 60, Rr, 90, Rr + 6, 180], .4]);
  }

  const hairPath = front.map(l => lock(l[0], l[1])).join('') + (curls ? curls.map(c => `M${f(c[0] - c[2])} ${f(c[1])}a${f(c[2])} ${f(c[2])} 0 1 0 ${f(c[2] * 2)} 0a${f(c[2])} ${f(c[2])} 0 1 0 ${f(-c[2] * 2)} 0Z`).join('') : '');
  const drawBack = () => { if (!back) return ''; if (line) return st(back, INK, 2); if (inked) return p(back, '#17151a'); return p(back, soft ? lg('bk', L, 100, Rr, 420, [[0, H.b], [.5, H.s], [1, H.s]]) : (cel ? H.s : H.b), 1, 0) + (cel ? st(back, H.s, 3) : ''); };
  const drawFront = () => {
    let g = '';
    if (hairPath && line) return front.map(l => st(cub(l[0]), INK, 1.8) + st(cub(l[1]), INK, 2.4) + [.35, .68].map(t => st(cub(sub(mix(l[0], l[1], t), .12, .8)), INK, .9, .55)).join('')).join('') + (curls || []).map(c => st(`M${f(c[0] - c[2] * .8)} ${f(c[1] + 4)}a${f(c[2] * .8)} ${f(c[2] * .8)} 0 1 1 ${f(c[2] * 1.2)} ${f(c[2] * .4)}`, INK, 1.6)).join('');
    front.forEach((l, i) => {
      const d = lock(l[0], l[1]), k = l[2];
      if (inked) { g += p(d, '#17151a'); [.3, .52, .7].forEach(t => g += st(cub(sub(mix(l[0], l[1], t), .28, .5 + R() * .12)), '#f7f3ea', 2.6 - t * 2, k > .4 ? .3 : .9)); return; }
      if (!soft) { g += p(d, H.b) + st(d, cel ? H.s : H.b, cel ? 1.6 : .8); if (cel) { g += p(lock(mix(l[0], l[1], 0), mix(l[0], l[1], .3 + k * .5)), H.s, .75); g += st(cub(sub(mix(l[0], l[1], .62), .3, .5)), H.h, 7 - k * 6, .85); } return; }
      const a = l[0], b = l[1]; const mx = (a[0] + a[6]) / 2, my = (a[1] + a[7]) / 2, nx = (b[0] + b[6]) / 2 + (b[2] - a[2]) * .4, ny = (b[1] + b[7]) / 2 + (b[3] - a[3]) * .4;
      g += p(d, lg('l' + i, mx, my, nx, ny, [[0, H.s], [.45, k > .5 ? H.s : H.b], [1, k > .3 ? H.s : H.b]]), 1) + st(d, H.s, .8, .5);
      const N = Math.round((hs === 'buzz' ? 60 : 34) * o.den);
      for (let j = 0; j < N; j++) { const t = (j + R() * .9) / N, c = mix(a, b, t), jit = (R() - .5) * 7; c[2] += jit; c[4] += jit * 1.4; c[6] += (R() - .5) * 9; const e = Math.sin(Math.PI * t), t0 = R() * .16; const lite = R(); g += st(cub(sub(c, t0, .82 + R() * .18)), lite > .62 - e * .2 + k * .3 ? H.h : lite > .3 ? H.b : H.s, .6 + R() * 1.5, .22 + e * .34 * (1 - k * .5)); }
      for (let j = 0; j < 13 * o.den; j++) { const t = .22 + R() * .62, c = sub(mix(a, b, t), .24 + R() * .1, .42 + R() * .14); g += st(cub(c), H.h, 1 + R() * 2.2, (.62 - k * .55) * (.5 + R() * .5), R() > .5 ? 1.2 : 0); }
    });
    if (curls) curls.forEach((c, i) => {
      const [x, y, r, k] = c;
      if (inked) { g += el(x, y, r, r, '#17151a') + st(`M${f(x - r * .5)} ${f(y)}a${f(r * .5)} ${f(r * .5)} 0 0 1 ${f(r * .8)} ${f(-r * .3)}`, '#f7f3ea', 2, .8); return; }
      if (!soft) { g += el(x, y, r, r, k > .55 && cel ? H.s : H.b) + (cel ? st(`M${f(x - r * .5)} ${f(y)}a${f(r * .5)} ${f(r * .5)} 0 0 1 ${f(r * .8)} ${f(-r * .3)}`, H.h, 3, .7) : ''); return; }
      g += el(x, y, r, r, rg('c' + i, x - r * .3, y - r * .4, r * 1.5, [[0, k > .6 ? H.b : H.h], [.3, H.b], [.85, H.s], [1, H.s]]), 1);
      for (let j = 0; j < 5 * o.den; j++) { const q = .35 + j * .13; g += st(`M${f(x - r * q)} ${f(y + r * .25)}a${f(r * q)} ${f(r * q)} 0 0 1 ${f(r * q * 1.75)} ${f(-r * q * .35)}`, j % 2 ? H.h : H.s, 1 + R() * 1.3, k > .6 ? .25 : .5); }
    });
    return g;
  };

  /* ---------- eye ---------- */
  const eye = d => {
    const x = cx + d * ex, y = eyeY, io = x - d * ew, oo = x + d * ew, tl = lerp(2, 5, s) + o.anger * -3;
    const iy = y + 2.5, oy = y - tl, up = `C${f(x - d * ew * .52)} ${f(y - eh * 1.32)} ${f(x + d * ew * .48)} ${f(y - eh * 1.42)} ${f(oo)} ${f(oy)}`, lo = `C${f(x + d * ew * .7)} ${f(y + eh * .95)} ${f(x - d * ew * .3)} ${f(y + eh * 1.12)} ${f(io)} ${f(iy)}`;
    const shp = `M${f(io)} ${f(iy)}${up}${lo}Z`, gx = x + o.gaze * ew * .3 + (d < 0 ? .8 : -.8), gy = y - eh * .1;
    const lashW = lerp(3, 6.5, s) * (soft ? 1 : 1.15);
    const upper = `M${f(io)} ${f(iy)}${up}l${f(d * lerp(3, 7, s))} ${f(-lerp(1, 5, s))}C${f(x + d * ew * .5)} ${f(y - eh * 1.42 - lashW * 1.5)} ${f(x - d * ew * .5)} ${f(y - eh * 1.32 - lashW)} ${f(io)} ${f(iy)}Z`;
    const crease = `M${f(io + d * 3)} ${f(iy - eh * .7 - 5)}C${f(x - d * ew * .4)} ${f(y - eh * 1.42 - lerp(5, 9, s))} ${f(x + d * ew * .5)} ${f(y - eh * 1.5 - lerp(5, 9, s))} ${f(oo + d * 3)} ${f(oy - 5)}`;
    defs.push(`<clipPath id="${id}e${d}"><path d="${shp}"/></clipPath>`);
    let g = '';
    if (line) return `<path d="${upper}" fill="${INK}"/>` + st(`M${f(oo)} ${f(oy)}${lo}`, INK, 1.4) + st(crease, INK, 1.2, .8) + `<g clip-path="url(#${id}e${d})"><circle cx="${f(gx)}" cy="${f(gy)}" r="${f(ir)}" fill="none" stroke="${INK}" stroke-width="1.8"/><circle cx="${f(gx)}" cy="${f(gy)}" r="${f(ir * .45)}" fill="${INK}"/></g><circle cx="${f(gx - ir * .35)}" cy="${f(gy - ir * .4)}" r="${f(ir * .2)}" fill="var(--fp)"/>`;
    if (soft) g += el(x, y - 2, ew * 1.35, eh * 1.25 + 9, K.s, .42, 6) + el(x - d * ew * .9, y - 8, 9, 13, K.d, .24, 5);
    g += p(shp, soft ? lg('w' + d, x, y - eh * 1.1, x, y + eh, [[0, '#a89ba3'], [.42, '#eee6e2'], [1, '#fffaf4']]) : '#fbf7f0');
    const Ir = o.iris;
    g += `<g clip-path="url(#${id}e${d})">`;
    if (soft) {
      g += el(gx, gy, ir + 1.2, ir + 1.2, '#1d1216', .85, .8) + el(gx, gy, ir, ir, rg('i' + d, gx, gy + ir * .35, ir * 1.2, [[0, Ir], [.55, Ir], [.9, '#1b1118'], [1, '#120b10']]));
      for (let j = 0; j < 26 * o.den; j++) { const a = R() * 6.283, r0 = ir * .45, r1 = ir * (.7 + R() * .2); g += st(`M${f(gx + Math.cos(a) * r0)} ${f(gy + Math.sin(a) * r0)}L${f(gx + Math.cos(a) * r1)} ${f(gy + Math.sin(a) * r1)}`, R() > .5 ? '#fff3cf' : '#1a0f12', .9, .24); }
      g += el(gx + ir * .12, gy + ir * .52, ir * .62, ir * .3, '#ffe9b8', .5, 1.8) + el(gx, gy, ir * .43, ir * .43, '#0d080c', 1, .4) + p(`M${f(x - ew - 4)} ${f(y - eh * 1.6)}h${f(ew * 2 + 8)}v${f(eh * .95)}q${f(-ew)} ${f(-eh * .4)} ${f(-ew * 2 - 8)} 0Z`, '#1a0e18', .5, 3);
    } else { g += el(gx, gy, ir, ir, inked ? '#17151a' : Ir) + el(gx, gy, ir * .45, ir * .45, '#120c10'); if (cel) g += p(`M${f(gx - ir)} ${f(gy)}A${f(ir)} ${f(ir)} 0 0 1 ${f(gx + ir)} ${f(gy)}Z`, '#120c10', .45) + el(gx, gy + ir * .5, ir * .6, ir * .28, '#fff', .35); }
    g += '</g>';
    g += el(gx - ir * .36, gy - ir * .42, ir * .25, ir * .29, '#fff', 1, soft ? .3 : 0) + el(gx + ir * .38, gy + ir * .34, ir * .1, ir * .1, '#fff', .75);
    if (soft) {
      g += el(io + d * 1.6, iy - .4, 3, 2.2, K.bl, .9, .5) + st(`M${f(oo)} ${f(oy)}${lo}`, '#ffe9df', 1.7, .65, .4) + st(`M${f(oo)} ${f(oy + 1.8)}${lo}`, K.d, 1.2, .5, .6) + st(`M${f(oo - d * 2)} ${f(oy + eh * .8 + 7)}Q${f(x)} ${f(y + eh + 11)} ${f(io)} ${f(iy + 7)}`, K.s, 2, .4, 1.6);
      g += p(`M${f(io)} ${f(iy - 3)}${up}L${f(oo + d * 2)} ${f(oy - 5)}C${f(x + d * ew * .5)} ${f(y - eh * 1.5 - 9)} ${f(x - d * ew * .4)} ${f(y - eh * 1.4 - 9)} ${f(io)} ${f(iy - 5)}Z`, K.b, .85, .6) + st(`M${f(x - d * ew * .5)} ${f(y - eh * 1.12 - 6)}Q${f(x)} ${f(y - eh * 1.3 - 7)} ${f(x + d * ew * .5)} ${f(y - eh * 1.14 - 6)}`, K.hi, 2.4, d < 0 ? .8 : .4, 1.4) + st(crease, K.d, 1.9, .65, .6);
    } else if (!inked) g += st(crease, K.s, 1.8); else g += st(crease, '#17151a', 2);
    g += p(upper, inked ? '#17151a' : '#1d1115');
    const NL = s > .3 ? 7 : 9; for (let j = 0; j < NL; j++) { const t = .42 + j / NL * .6, u = 1 - t, X = u * u * u * io + 3 * u * u * t * (x - d * ew * .52) + 3 * u * t * t * (x + d * ew * .48) + t * t * t * oo, Y = u * u * u * iy + 3 * u * u * t * (y - eh * 1.32) + 3 * u * t * t * (y - eh * 1.42) + t * t * t * oy, q = lerp(4, 9, s) * (.5 + t * .6); g += st(`M${f(X)} ${f(Y - 1)}q${f(d * q * .3 * t)} ${f(-q * .7)} ${f(d * q * t)} ${f(-q)}`, inked ? '#17151a' : '#1d1115', 1.3, .9); }
    return g;
  };
  const brow = d => {
    const a = o.anger, x0 = cx + d * lerp(15, 18, s), x1 = cx + d * (ex + ew * 1.32), y0 = browY + 5 + a * 11 - Math.max(0, -a) * 8 + Math.max(0, -a) * 0, y1 = browY + 6 - a * 5 + Math.max(0, -a) * 9, mx = lerp(x0, x1, .6), my = browY - 9 + a * 1, t = lerp(7, 9.5, s);
    const d1 = `M${f(x0)} ${f(y0)}Q${f(mx)} ${f(my - 2)} ${f(x1)} ${f(y1)}Q${f(mx)} ${f(my + t)} ${f(x0 + d * 1)} ${f(y0 + t)}Z`;
    if (line) return st(d1, INK, 1.6);
    let g = p(d1, inked ? '#17151a' : H.s, soft ? .72 : 1, soft ? 1 : 0);
    if (soft) for (let j = 0; j < 26 * o.den; j++) { const q = j / (26 * o.den), X = lerp(x0, x1, q), Y = (1 - q) * (1 - q) * y0 + 2 * q * (1 - q) * my + q * q * y1; g += st(`M${f(X)} ${f(Y + t * (1 - q) * .9)}l${f(d * (3 + q * 7))} ${f(-(7 - q * 6))}`, R() > .7 ? H.b : H.s, 1.1, .75); }
    return g;
  };

  /* ---------- assemble ---------- */
  const ear = d => { const x = cx + d * (hw - 3), y = eyeY + 2, q = o.ears; const e = q ? `M${f(x)} ${f(y - 14)}C${f(x + d * 20)} ${f(y - 34)} ${f(x + d * 40)} ${f(y - 52)} ${f(x + d * 62)} ${f(y - 58)}C${f(x + d * 50)} ${f(y - 14)} ${f(x + d * 24)} ${f(y + 24)} ${f(x - d * 2)} ${f(y + 32)}Z` : `M${f(x)} ${f(y - 12)}C${f(x + d * 14)} ${f(y - 24)} ${f(x + d * 24)} ${f(y - 10)} ${f(x + d * 20)} ${f(y + 10)}C${f(x + d * 18)} ${f(y + 26)} ${f(x + d * 10)} ${f(y + 42)} ${f(x - d * 2)} ${f(y + 36)}Z`; const inn = q ? `M${f(x + d * 4)} ${f(y - 6)}Q${f(x + d * 28)} ${f(y - 26)} ${f(x + d * 50)} ${f(y - 48)}M${f(x + d * 6)} ${f(y + 12)}Q${f(x + d * 18)} ${f(y)} ${f(x + d * 24)} ${f(y - 14)}` : `M${f(x + d * 4)} ${f(y - 6)}Q${f(x + d * 17)} ${f(y - 14)} ${f(x + d * 14)} ${f(y + 8)}Q${f(x + d * 12)} ${f(y + 18)} ${f(x + d * 5)} ${f(y + 22)}`; if (line) return st(e, INK, 2) + st(inn, INK, 1.2); return p(e, soft ? lg('er' + d, x - 20, y - 20, x + 20, y + 30, d < 0 ? [[0, K.hi], [.6, K.b], [1, K.s]] : [[0, K.b], [.5, K.s], [1, K.s]]) : inked ? '#f7f3ea' : (d > 0 && cel ? K.s : K.b)) + (soft ? st(e, K.d, 1, .35) : flat ? '' : st(e, INK, 2)) + st(inn, inked ? INK : K.d, 2.4, soft ? .5 : .8, 1.2); };

  if (o.bg) out.push(`<rect x="-300" y="-100" width="1000" height="800" fill="${o.bg}"/>`);
  if (o.bg && soft) out.push(el(120, 130, 210, 190, '#fff', .16, 40) + el(330, 420, 170, 130, '#000', .16, 40));
  const G = [];
  if (o.mode === 'con') {
    G.push(constructionHead({ cx, topY, eyeY, browY, noseY, mouthY, chinY, hw, jw, cw, jy, face, neck, body, lv: o.lv ?? 9 }));
  } else {
    if (back) G.push(drawBack());
    if (o.ears || showEar) G.push(ear(-1), ear(1));
    // neck
    if (line) G.push(st(`M${f(cx - nk + 1)} 330C${f(cx - nk + 2)} 360 ${f(cx - nk)} 380 ${f(cx - nk - 26)} 398M${f(cx + nk - 1)} 330C${f(cx + nk - 2)} 360 ${f(cx + nk)} 380 ${f(cx + nk + 26)} 398`, INK, 2));
    else {
      G.push(p(neck, soft ? lg('nk', cx - 50, 340, cx + 50, 400, [[0, K.b], [.45, K.s], [1, K.d]]) : inked ? '#f7f3ea' : K.b));
      const cast = `M${f(cx - nk - 30)} 280L${f(cx - nk - 4)} 338Q${cx - 6} 408 ${f(cx + nk + 6)} 384L${f(cx + nk + 30)} 280Z`;
      if (!flat) G.push(`<g clip-path="url(#${id}n)">` + p(cast, inked ? '#17151a' : cel ? K.s : K.d, soft ? .68 : 1, 7) + (soft ? st(`M${f(cx - 30)} 402Q${f(cx - 14)} 392 ${f(cx - 9)} 412M${f(cx + 34)} 400Q${f(cx + 16)} 392 ${f(cx + 11)} 412`, K.d, 4, .4, 3) + st(`M${f(cx + nk - 4)} 320L${f(cx + nk - 5)} 372`, o.cool, 5, .35, 4) : '') + '</g>');
      if (!soft && !flat) G.push(st(`M${f(cx - nk + 1)} 330C${f(cx - nk + 2)} 360 ${f(cx - nk)} 380 ${f(cx - nk - 26)} 398M${f(cx + nk - 1)} 330C${f(cx + nk - 2)} 360 ${f(cx + nk)} 380 ${f(cx + nk + 26)} 398`, INK, 2.4));
    }
    // clothing
    if (line) G.push(st(body, INK, 2.2) + st(`M${f(cx - nk - 16)} 393C${f(cx - 40)} 442 ${f(cx + 40)} 442 ${f(cx + nk + 16)} 393`, INK, 1.4));
    else {
      G.push(p(body, soft ? lg('bd', 60, 400, 340, 480, [[0, o.top], [.5, o.top], [1, '#0d0c12']]) : o.top));
      G.push(`<g clip-path="url(#${id}t)">` + (flat ? '' : p(`M${cx + 40} 390L420 380V500H${cx + 20}C${cx + 60} 460 ${cx + 20} 430 ${cx + 40} 390Z`, '#0d0c18', inked ? 1 : .32, 14)) + (soft ? el(cx - 92, 424, 60, 14, '#fff', .28, 9) + st(`M${cx - 80} 480Q${cx - 62} 440 ${cx - 70} 418M${cx + 92} 482Q${cx + 70} 446 ${cx + 84} 420`, '#0d0c18', 5, .3, 4) + p(`M${f(cx - nk - 20)} 390C${f(cx - 44)} 446 ${f(cx + 60)} 450 ${f(cx + nk + 24)} 388`, '#0d0c18', .28, 6) : '') + '</g>');
      G.push(st(`M${f(cx - nk - 16)} 393C${f(cx - 34)} 432 ${f(cx + 34)} 432 ${f(cx + nk + 16)} 393`, soft ? o.top : INK, soft ? 9 : 2.2) + (soft ? st(`M${f(cx - nk - 19)} 395C${f(cx - 36)} 437 ${f(cx + 36)} 437 ${f(cx + nk + 19)} 395`, '#0d0c18', 2, .35, 1) + st(`M${f(cx - nk - 13)} 390C${f(cx - 40)} 420 ${f(cx - 20)} 426 ${cx} 427`, '#fff', 2, .35, 1) : ''));
      if (!soft && !flat) G.push(st(body, INK, 2.6));
    }
    // face
    if (line) G.push(`<path d="${face}" fill="var(--fp)"/>` + st(`M${f(cx - hw)} ${f(eyeY - 34)}C${f(cx - hw - 3)} ${f(eyeY + 24)} ${f(cx - hw + 5)} ${f(jy - 22)} ${f(cx - jw)} ${f(jy)}C${f(cx - jw + 9)} ${f(jy + 22)} ${f(cx - cw - 16)} ${f(chinY)} ${cx} ${f(chinY)}C${f(cx + cw + 16)} ${f(chinY)} ${f(cx + jw - 9)} ${f(jy + 22)} ${f(cx + jw)} ${f(jy)}C${f(cx + hw - 5)} ${f(jy - 22)} ${f(cx + hw + 3)} ${f(eyeY + 24)} ${f(cx + hw)} ${f(eyeY - 34)}`, INK, 2.6));
    else {
      G.push(p(face, soft ? rg('fc', cx - 34, eyeY - 30, 176, [[0, K.hi], [.34, K.b], [.74, K.b], [1, K.s]], cx - 48, eyeY - 48) : inked ? '#f7f3ea' : K.b));
      const term = `M${f(cx + 130)} 60L${f(cx + 58)} 100C${f(cx + 74)} ${f(eyeY - 60)} ${f(cx + 62)} ${f(eyeY - 26)} ${f(cx + ex + ew * .6)} ${f(eyeY - 20)}C${f(cx + ex + ew + 4)} ${f(eyeY + 8)} ${f(cx + hw - 16)} ${f(eyeY + 26)} ${f(cx + hw * .62)} ${f(eyeY + 44)}C${f(cx + hw * .5)} ${f(mouthY - 24)} ${f(cx + mw + 14)} ${f(mouthY + 8)} ${f(cx + 20)} ${f(chinY + 14)}L${f(cx + 140)} ${f(chinY + 14)}Z`;
      if (!flat) {
        let g = `<g clip-path="url(#${id}f)">`;
        g += p(term, inked ? `url(#${id}ht)` : K.s, soft ? .72 : 1, 13);
        if (soft) {
          g += p(term, K.d, .3, 22, 'transform="translate(26 6)"');
          g += el(cx - ex - 8, noseY - 8, 30, 20, K.bl, .5, 13) + el(cx + ex + 6, noseY - 6, 28, 19, K.bl, .42, 13) + el(cx, noseY - 3, nw + 5, 9, K.bl, .35, 6);
          g += el(cx - hw + 6, jy + 8, 18, 40, K.s, .4, 11) + el(cx, chinY + 2, 60, 13, K.s, .55, 8);
          g += p(`M${f(cx - lerp(13, 15, s))} ${f(browY + 12)}Q${f(cx - 6)} ${f(eyeY)} ${f(cx - nw + 5)} ${f(noseY - 14)}L${f(cx - nw - 5)} ${f(noseY - 4)}Q${f(cx - 20)} ${f(eyeY + 10)} ${f(cx - 20)} ${f(browY + 14)}Z`, K.s, .32, 4);
          g += p(`M${f(cx + 15)} ${f(browY + 10)}Q${f(cx + 5)} ${f(eyeY + 2)} ${f(cx + 7)} ${f(noseY - 16)}L${f(cx + nw + 6)} ${f(noseY)}Q${f(cx + 20)} ${f(eyeY + 14)} ${f(cx + 24)} ${f(browY + 14)}Z`, K.s, .8, 4.5);
          g += el(cx - 30, topY + 62, 44, 24, K.hi, .75, 14) + el(cx - ex - 14, eyeY + eh + 22, 22, 9, K.hi, .8, 7, `transform="rotate(20 ${f(cx - ex - 14)} ${f(eyeY + eh + 22)})"`) + el(cx - 8, chinY - 16, 13, 7, K.hi, .6, 5) + st(`M${f(cx - 3)} ${f(eyeY - 12)}L${f(cx - 3)} ${f(noseY - 20)}`, K.hi, 6, .75, 3);
          g += st(`M${f(cx + hw - 1)} ${f(eyeY - 10)}C${f(cx + hw)} ${f(eyeY + 30)} ${f(cx + hw - 8)} ${f(jy - 20)} ${f(cx + jw - 2)} ${f(jy)}C${f(cx + jw - 12)} ${f(jy + 24)} ${f(cx + cw + 10)} ${f(chinY - 3)} ${f(cx + 12)} ${f(chinY - 2)}`, o.cool, 7, .62, 3.4);
          if (o.warm) g += st(`M${f(cx - hw + 1)} ${f(eyeY - 30)}C${f(cx - hw)} ${f(eyeY + 30)} ${f(cx - hw + 8)} ${f(jy - 20)} ${f(cx - jw + 2)} ${f(jy)}`, o.warm, 8, .8, 3.5);
        }
        // hair cast shadow
        if (hairPath && o.shadow) g += `<g transform="translate(5 ${soft ? 11 : 9})">` + p(hairPath, inked ? '#17151a' : cel ? K.s : K.d, soft ? .5 : 1, 4.5) + '</g>';
        if (o.freckles) for (let j = 0; j < 46; j++) { const d = R() > .5 ? 1 : -1; g += el(cx + d * (6 + R() * 58), noseY - 26 + R() * 26, .8 + R() * 1.2, .8 + R(), K.d, .32); }
        if (o.beard) { g += p(`M${f(cx - hw + 2)} ${f(noseY - 10)}C${f(cx - jw + 6)} ${f(mouthY - 6)} ${f(cx - 40)} ${f(noseY + 12)} ${cx} ${f(noseY + 13)}C${f(cx + 40)} ${f(noseY + 12)} ${f(cx + jw - 6)} ${f(mouthY - 6)} ${f(cx + hw - 2)} ${f(noseY - 10)}L${f(cx + hw + 20)} 390H${f(cx - hw - 20)}Z`, inked ? '#17151a' : H.s, soft ? .8 : 1, 4); if (soft) for (let j = 0; j < 220 * o.den; j++) { const a = R() * Math.PI, rr = .62 + R() * .42, X = cx + Math.cos(a) * jw * rr * 1.12, Y = mouthY - 14 + Math.sin(a) * 62 * rr; g += st(`M${f(X)} ${f(Y)}q${f((X - cx) * .03)} 5 ${f((X - cx) * -.02)} 10`, R() > .6 ? H.h : H.s, 1.1, .5); } }
        g += '</g>'; G.push(g);
      } else if (o.beard) G.push(`<g clip-path="url(#${id}f)">` + p(`M${f(cx - hw + 2)} ${f(noseY - 10)}C${f(cx - jw + 6)} ${f(mouthY - 6)} ${f(cx - 40)} ${f(noseY + 12)} ${cx} ${f(noseY + 13)}C${f(cx + 40)} ${f(noseY + 12)} ${f(cx + jw - 6)} ${f(mouthY - 6)} ${f(cx + hw - 2)} ${f(noseY - 10)}L${f(cx + hw + 20)} 390H${f(cx - hw - 20)}Z`, H.s) + '</g>');
      if (!soft && !flat) G.push(st(face, INK, cel ? 2.6 : 3.4));
    }
    // nose
    const wing = d => `M${f(cx + d * (nw - 1))} ${f(noseY - 12)}Q${f(cx + d * (nw + 5))} ${f(noseY - 2)} ${f(cx + d * (nw - 2))} ${f(noseY + 4)}Q${f(cx + d * (nw - 7))} ${f(noseY + 5)} ${f(cx + d * 5)} ${f(noseY + 7)}`;
    if (soft) G.push(p(`M${f(cx - nw - 1)} ${f(noseY - 3)}Q${f(cx - nw * .5)} ${f(noseY + 1)} ${cx} ${f(noseY + 1)}Q${f(cx + nw * .5)} ${f(noseY)} ${f(cx + nw + 2)} ${f(noseY - 6)}Q${f(cx + nw + 6)} ${f(noseY + 10)} ${f(cx + 10)} ${f(noseY + 17)}Q${cx} ${f(noseY + 12)} ${f(cx - 8)} ${f(noseY + 10)}Q${f(cx - nw)} ${f(noseY + 8)} ${f(cx - nw - 1)} ${f(noseY - 3)}Z`, K.d, .42, 3.2) + el(cx - nw * .5, noseY + 2.6, nw * .28, 2.6, K.d, .9, .9) + el(cx + nw * .52, noseY + 2.6, nw * .3, 2.8, K.d, .95, .9) + st(wing(1), K.d, 1.6, .5, 1) + st(wing(-1), K.s, 1.6, .7, 1) + el(cx - 4, noseY - 10, 7, 5.4, K.hi, .95, 2.6) + el(cx - 4.5, noseY - 11, 2.6, 2, '#fff', .85, .7));
    else if (line) G.push(st(wing(1), INK, 1.8) + st(wing(-1), INK, 1.8) + st(`M${f(cx + 5)} ${f(eyeY + 4)}Q${f(cx + 7)} ${f(noseY - 22)} ${f(cx + nw - 4)} ${f(noseY - 14)}`, INK, 1, .6));
    else G.push((flat ? '' : p(`M${f(cx - nw)} ${f(noseY)}Q${cx} ${f(noseY + 3)} ${f(cx + nw)} ${f(noseY - 4)}Q${f(cx + 8)} ${f(noseY + 16)} ${f(cx - nw)} ${f(noseY)}Z`, inked ? '#17151a' : K.s)) + st(s > 1 ? `M${f(cx - 4)} ${f(noseY + 2)}q5 4 9 -2` : wing(1) + wing(-1), INK, cel || inked ? 2 : 1.6, flat ? .5 : 1));
    // mouth
    const cy = mouthY - sm * 9, my = mouthY + sm * 3, op = o.open * 26;
    const mline = `M${f(cx - mw)} ${f(cy)}Q${f(cx - mw * .45)} ${f(my - 1)} ${f(cx - 5)} ${f(my - 1)}Q${cx} ${f(my + 1.5)} ${f(cx + 5)} ${f(my - 1)}Q${f(cx + mw * .45)} ${f(my - 1)} ${f(cx + mw)} ${f(cy)}`;
    const ulip = `M${f(cx - mw)} ${f(cy)}Q${f(cx - 14)} ${f(my - 10)} ${f(cx - 6)} ${f(my - 10)}Q${cx} ${f(my - 7)} ${f(cx + 6)} ${f(my - 10)}Q${f(cx + 14)} ${f(my - 10)} ${f(cx + mw)} ${f(cy)}Q${f(cx + mw * .45)} ${f(my - 1)} ${f(cx + 5)} ${f(my - 1)}Q${cx} ${f(my + 1.5)} ${f(cx - 5)} ${f(my - 1)}Q${f(cx - mw * .45)} ${f(my - 1)} ${f(cx - mw)} ${f(cy)}Z`;
    const llip = `M${f(cx - mw + 2)} ${f(cy + .6)}Q${f(cx - mw * .4)} ${f(my + op)} ${cx} ${f(my + op)}Q${f(cx + mw * .4)} ${f(my + op)} ${f(cx + mw - 2)} ${f(cy + .6)}Q${f(cx + mw * .55)} ${f(my + 12 + op)} ${cx} ${f(my + 12.5 + op)}Q${f(cx - mw * .55)} ${f(my + 12 + op)} ${f(cx - mw + 2)} ${f(cy + .6)}Z`;
    const cav = `M${f(cx - mw + 1)} ${f(cy)}Q${cx} ${f(my - 5)} ${f(cx + mw - 1)} ${f(cy)}Q${f(cx + mw * .5)} ${f(my + op * 1.02 + 2)} ${cx} ${f(my + op * 1.02 + 2)}Q${f(cx - mw * .5)} ${f(my + op * 1.02 + 2)} ${f(cx - mw + 1)} ${f(cy)}Z`;
    if (line) G.push(st(mline, INK, 2.2) + (o.open ? st(cav, INK, 1.8) : '') + st(`M${f(cx - 12)} ${f(my + 12 + op)}Q${cx} ${f(my + 15 + op)} ${f(cx + 12)} ${f(my + 12 + op)}`, INK, 1.4) + (s < .7 ? st(`M${f(cx - 14)} ${f(my - 10)}Q${cx - 6} ${f(my - 12)} ${cx} ${f(my - 8)}Q${cx + 6} ${f(my - 12)} ${f(cx + 14)} ${f(my - 10)}`, INK, 1, .6) : ''));
    else {
      if (soft) G.push(el(cx + 2, my + 19 + op, mw * .7, 5, K.d, .42, 4) + st(`M${f(cx - mw - 4)} ${f(cy + 1)}q-3 2 -4 5M${f(cx + mw + 4)} ${f(cy + 1)}q3 2 4 5`, K.d, 3, .3, 2));
      if (o.open) { defs.push(`<clipPath id="${id}m"><path d="${cav}"/></clipPath>`); G.push(p(cav, '#3a1118') + `<g clip-path="url(#${id}m)">` + p(`M${f(cx - mw)} ${f(cy - 8)}H${f(cx + mw)}V${f(my + Math.min(8, op * .4) - 1)}Q${cx} ${f(my + Math.min(8, op * .4) + 2)} ${f(cx - mw)} ${f(my + Math.min(8, op * .4) - 1)}Z`, '#f6efe8') + el(cx, my + op + 3, mw * .55, 8, '#b4505a', .9, 1) + '</g>'); }
      if (soft) G.push(p(ulip, lg('ul', cx - 20, my - 10, cx + 24, my + 2, [[0, K.lip], [1, K.d]]), .92, .5) + p(llip, lg('ll', cx - 20, my, cx + 24, my + 13, [[0, K.bl], [.5, K.lip], [1, K.s]]), .95, .5) + el(cx - 6, my + 6 + op, mw * .32, 2, '#fff', .55, 1) + (o.open ? '' : st(mline, K.d, 2, .95, .4)));
      else if (cel && s > 1) G.push(st(mline, INK, 2.2)); else G.push((inked ? '' : p(ulip, K.lip) + p(llip, K.bl)) + (flat ? '' : st(mline, INK, 2.4) + st(`M${f(cx - 11)} ${f(my + 13 + op)}Q${cx} ${f(my + 16 + op)} ${f(cx + 11)} ${f(my + 13 + op)}`, INK, 2)));
    }
    G.push(eye(-1), eye(1));
    if (o.glasses) { const gr = ew + 10; G.push([-1, 1].map(d => `<rect x="${f(cx + d * ex - gr)}" y="${f(eyeY - gr * .78)}" width="${f(gr * 2)}" height="${f(gr * 1.62)}" rx="${f(gr * .7)}" fill="#dff0ff" fill-opacity="${line ? 0 : .1}" stroke="${line ? INK : '#2a2024'}" stroke-width="4"/>` + (soft ? st(`M${f(cx + d * ex - gr * .6)} ${f(eyeY - gr * .4)}q${f(gr * .3)} -8 ${f(gr * .6)} -9`, '#fff', 3, .6, .6) : '')).join('') + st(`M${f(cx - ex + gr)} ${f(eyeY - 4)}Q${cx} ${f(eyeY - 12)} ${f(cx + ex - gr)} ${f(eyeY - 4)}`, line ? INK : '#2a2024', 4)); }
    G.push(drawFront(), brow(-1), brow(1));
    if (o.ring) G.push(st(`M${f(L + 10)} 138Q${cx} 88 ${f(Rr - 10)} 138`, '#e9c46a', 4) + st(`M${f(L + 10)} 137Q${cx} 87 ${f(cx - 10)} 111`, '#fff3c4', 1.4) + `<path d="M${cx} 104l9 12-9 14-9-14Z" fill="#59c3d8" stroke="#e9c46a" stroke-width="2"/>`);
    if (inked) defs.push(`<pattern id="${id}ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="#f7f3ea"/><circle cx="3" cy="3" r="1.9" fill="${o.dot || '#17151a'}"/></pattern>`);
  }
  out.push(`<g transform="${o.flip ? 'translate(400 0) scale(-1 1) ' : ''}rotate(${o.tilt} 200 330)">${G.join('')}</g>`);
  return `<svg class="hd ${o.cls}" viewBox="${o.vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${o.label || 'Portrait illustration'}" xmlns="http://www.w3.org/2000/svg"><defs>${defs.join('')}</defs>${out.join('')}</svg>`;
}

/* Loomis-style construction drawn in pencil blue, built up by level */
function constructionHead(g) {
  const f = n1, { cx, topY, eyeY, browY, noseY, mouthY, chinY, hw, jw, jy, face, neck, body, lv } = g, r = (browY + 40 - topY) * .72, by = topY + r;
  const b = (d, w = 1.6, x = '') => `<path d="${d}" class="b" stroke-width="${w}" ${x}/>`, h = (y, w = hw) => b(`M${f(cx - w - 14)} ${f(y)}Q${cx} ${f(y + 7)} ${f(cx + w + 14)} ${f(y)}`);
  let s = '';
  if (lv >= 0) s += `<ellipse cx="${cx}" cy="${f(by)}" rx="${f(hw)}" ry="${f(r)}" class="b"/><ellipse cx="${cx + 1}" cy="${f(by + 1)}" rx="${f(hw + 2)}" ry="${f(r + 2)}" class="b" opacity=".35"/>`;
  if (lv >= 1) s += b(`M${cx} ${topY}Q${cx - 3} ${f(eyeY)} ${cx} ${f(chinY)}`) + h(browY + 8);
  if (lv >= 2) s += h(noseY + 6, hw - 18) + h(chinY, 40) + b(`M${f(cx - hw)} ${f(by + 10)}C${f(cx - hw)} ${f(jy - 30)} ${f(cx - jw - 4)} ${f(jy)} ${f(cx - 30)} ${f(chinY)}H${f(cx + 30)}C${f(cx + jw + 4)} ${f(jy)} ${f(cx + hw)} ${f(jy - 30)} ${f(cx + hw)} ${f(by + 10)}`, 2.2);
  if (lv >= 3) s += h(eyeY) + [-1, 1].map(d => `<ellipse cx="${f(cx + d * 41)}" cy="${f(eyeY)}" rx="25" ry="19" class="b"/>`).join('') + b(`M${cx - 9} ${f(browY + 12)}L${cx - 16} ${f(noseY)}L${cx} ${f(noseY + 9)}L${cx + 16} ${f(noseY)}L${cx + 9} ${f(browY + 12)}M${cx - 16} ${f(noseY)}Q${cx} ${f(noseY - 9)} ${cx + 16} ${f(noseY)}`) + b(`M${cx - 27} ${f(mouthY)}H${cx + 27}M${cx - 18} ${f(mouthY + 12)}H${cx + 18}`);
  if (lv >= 4) s += b(neck) + b(body);
  return s;
}
