/* Accounts and online saving through Supabase. Without a configured project the app runs in device-only mode. */
const Cloud = {
  sb: null, state: 'device', _t: 0, _busy: false,
  init() { const c = window.SDA_CONFIG || {}; if (c.supabaseUrl && c.supabaseKey && window.supabase) { this.sb = window.supabase.createClient(c.supabaseUrl, c.supabaseKey); this.sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') setTimeout(() => ACT.newPass(), 400); }); } return !!this.sb; },
  get on() { return !!this.sb && !USER.guest; },
  set(s) { this.state = s; this.badge(); },
  badge() { const e = $('#sync'); if (!e) return; const m = { device: ['Saved on this device', ''], ok: ['Saved online', 'ok'], busy: ['Saving online', ''], bad: ['Offline, will sync later', 'bad'] }[this.on ? this.state : 'device']; e.textContent = m[0]; e.className = 'sync ' + m[1]; },
  pushState(now) { if (!this.on) return; LS.set('sda:dirty:' + USER.id, 1); this.set('busy'); clearTimeout(this._t); this._t = setTimeout(() => this.sendState(), now ? 0 : 1200); },
  async sendState() { if (!this.on) return; const sent = S.ts; try { const { error } = await this.sb.from('progress').upsert({ user_id: USER.id, data: S, updated_at: new Date().toISOString() }); if (error) throw error; if (S.ts === sent) LS.del('sda:dirty:' + USER.id); if (!ART.some(a => a.dirty)) this.set('ok'); } catch (e) { console.warn('Progress sync failed', e.message); this.set('bad'); } },
  async pull() { if (!this.on) return; this.set('busy'); try {
      const [p, a] = await Promise.all([this.sb.from('progress').select('data').maybeSingle(), this.sb.from('artworks').select('id,meta,updated_at')]); if (p.error) throw p.error; if (a.error) throw a.error;
      const had = S.ts; S = p.data ? mergeState(S, p.data.data) : S; LS.set(stKey(), S);
      for (const w of a.data) { const m = w.meta, i = ART.findIndex(x => x.id === w.id); if (i < 0) { ART.push(m); await DB.set('meta', m.id, m); } else if ((m.d2 || 0) > (ART[i].d2 || 0)) { (m.files || []).forEach(f => { DB.del('blob', m.id + '/' + f); delete URLS[m.id + '/' + f]; }); ART[i] = m; await DB.set('meta', m.id, m); } }
      if (!p.data || LS.get('sda:dirty:' + USER.id) || had > (p.data.data.ts || 0)) await this.sendState(); else this.set('ok'); this.pushArt(); return true;
    } catch (e) { console.warn('Could not reach online saves', e.message); this.set('bad'); return false; } },
  async pushArt() { if (!this.on || this._busy) return; this._busy = true; try { let m; while ((m = ART.find(a => a.dirty))) { this.set('busy'); const stamp = m.d2, base = `${USER.id}/${m.id}/`;
        if (m.gone) { const { error } = await this.sb.storage.from('art').remove((m.files || []).map(f => base + f)); if (error) throw error; }
        else if (m.up !== m.d2f) for (const f of m.files || []) { const b = await DB.get('blob', m.id + '/' + f); if (!b) continue; const { error } = await this.sb.storage.from('art').upload(base + f, b, { upsert: true, contentType: b.type }); if (error) throw error; }
        m.up = m.d2f; const row = { ...m }; delete row.dirty; const { error } = await this.sb.from('artworks').upsert({ user_id: USER.id, id: m.id, meta: row, updated_at: new Date().toISOString() }); if (error) throw error;
        if (m.d2 === stamp) delete m.dirty; await DB.set('meta', m.id, m); } this.set('ok'); } catch (e) { console.warn('Artwork sync failed', e.message); this.set('bad'); } finally { this._busy = false; } },
  async file(id, f) { if (!this.on) return null; try { const { data, error } = await this.sb.storage.from('art').download(`${USER.id}/${id}/${f}`); return error ? null : data; } catch { return null; } },
  async critique(body) { const { data, error } = await this.sb.functions.invoke('critique', { body }); if (error) { let m = error.message; try { m = (await error.context.json()).error || m; } catch { } throw new Error(m); } return data; }
};
addEventListener('online', () => { if (Cloud.on) { Cloud.sendState(); Cloud.pushArt(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && Cloud.on && LS.get('sda:dirty:' + USER.id)) { clearTimeout(Cloud._t); Cloud.sendState(); } });
setInterval(() => { if (Cloud.on && Cloud.state === 'bad' && navigator.onLine) { Cloud.sendState(); Cloud.pushArt(); } }, 45e3);

/* ---- login screen ---- */
let LMODE = 'in';
const heroArt = o => ({ bg: '#3d6a9c', skin: 'tan', hair: 'waves', hc: 'chestnut', iris: '#8a5a2a', top: '#ece4d5', smile: .55, den: 1.5, ...o });
function loginView(msg = '') {
  const ready = !!Cloud.sb, up = LMODE === 'up', rs = LMODE === 'reset'; $('#app').hidden = true; $('#studio').hidden = true; $('#login').hidden = false; document.title = "Spencer's Drawing Aid";
  $('#login').innerHTML = wipe(head(heroArt({ mode: 'con', bg: null, cls: 'conh' })), head(heroArt({})), 36) + `<div class="form"><form id="lf" novalidate><h1>Spencer's Drawing Aid</h1><p class="mute">Learn to draw believable characters, from your first line to a finished portrait.</p>
  ${ready ? `<div class="row" role="tablist"><button type="button" class="chip" role="tab" aria-selected="${!up}" data-act="lmode" data-x="in">Log in</button><button type="button" class="chip" role="tab" aria-selected="${up}" data-act="lmode" data-x="up">Create account</button></div>
  ${up ? '<label class="f">Your name<input type="text" id="l-name" autocomplete="given-name" maxlength="40"></label>' : ''}
  <label class="f">Email<input type="email" id="l-email" autocomplete="email" required></label>
  ${rs ? '' : `<label class="f">Password<input type="password" id="l-pass" autocomplete="${up ? 'new-password' : 'current-password'}" required minlength="8"></label>`}
  <p class="err" id="l-err" role="alert">${esc(msg)}</p><button class="btn p w" id="l-go">${rs ? 'Email me a reset link' : up ? 'Create account' : 'Log in'}</button>
  ${up ? '<p class="sm mute">Use at least 8 characters. Your drawings are private to your account.</p>' : `<button type="button" class="btn t s" data-act="lmode" data-x="${rs ? 'in' : 'reset'}">${rs ? 'Back to log in' : 'Forgot your password?'}</button>`}` : '<p class="fb">Online accounts are not connected yet. You can start now and your work is saved in this browser.</p>'}
  <button type="button" class="btn ${ready ? 'g' : 'p'} w" data-act="guest">${ready ? 'Look around without an account' : 'Start drawing'}</button>${ready ? '<p class="sm mute">Without an account, work stays in this browser only. You can move it into an account later.</p>' : ''}</form></div>`; wipes();
}
ACT.lmode = x => { const v = $('#l-email')?.value; LMODE = x; loginView(); if (v) $('#l-email').value = v; };
ACT.guest = () => { LS.set('sda:guest', 1); enter({ id: 'guest', guest: true }); };
document.addEventListener('submit', async e => { if (e.target.id !== 'lf') return; e.preventDefault(); const er = $('#l-err'), b = $('#l-go'), email = $('#l-email').value.trim(), pass = $('#l-pass')?.value; er.textContent = '';
  if (!/^\S+@\S+\.\S+$/.test(email)) return er.textContent = 'Enter a valid email address.'; if (LMODE !== 'reset' && (pass || '').length < (LMODE === 'up' ? 8 : 1)) return er.textContent = LMODE === 'up' ? 'Choose a password with at least 8 characters.' : 'Enter your password.';
  b.disabled = true; const A = Cloud.sb.auth, back = location.origin + location.pathname; try {
    if (LMODE === 'reset') { const { error } = await A.resetPasswordForEmail(email, { redirectTo: back }); if (error) throw error; LMODE = 'in'; loginView(); $('#l-err').textContent = ''; toast('If that address has an account, a reset link is on its way.'); return; }
    const { data, error } = LMODE === 'up' ? await A.signUp({ email, password: pass, options: { data: { name: $('#l-name').value.trim() }, emailRedirectTo: back } }) : await A.signInWithPassword({ email, password: pass }); if (error) throw error;
    if (!data.session) { LMODE = 'in'; loginView(); toast('Check your email for a confirmation link, then log in.'); return; } await enterUser(data.user);
  } catch (x) { const m = x.message || ''; $('#l-err').textContent = /invalid login/i.test(m) ? 'That email and password do not match an account.' : /not confirmed/i.test(m) ? 'Confirm your email first, using the link we sent you.' : /already registered/i.test(m) ? 'That email already has an account. Log in instead.' : /fetch/i.test(m) ? 'Could not reach the server. Check your connection and try again.' : m || 'Something went wrong. Try again.'; } finally { if ($('#l-go')) $('#l-go').disabled = false; } });
async function enterUser(u) { await enter({ id: u.id, email: u.email, name: u.user_metadata?.name || '' }); }
async function enter(u) {
  const guestS = !u.guest && LS.get('sda:state:guest'); let guestArt = null;
  if (guestS && (guestS.ts || 0) > 0) { USER = { id: 'guest', guest: true }; guestArt = (await DB.all('meta').catch(() => [])).filter(a => !a.gone); for (const a of guestArt) { a._b = {}; for (const f of a.files || []) a._b[f] = await DB.get('blob', a.id + '/' + f); } }
  USER = u; S = { ...FRESH(), ...(LS.get(stKey()) || {}) }; ART = (await DB.all('meta').catch(() => [])) || []; if (u.name && !S.name) S.name = u.name;
  $('#login').hidden = true; $('#login').innerHTML = ''; $('#app').hidden = false; Studio.reset(); route();
  if (!u.guest) { const ok = await Cloud.pull(); if (guestS && guestS.ts && ok) { S = mergeState(S, guestS); save(); for (const a of guestArt) { const f = a._b; delete a._b; await putArt({ ...a, up: 0 }, f); } LS.del('sda:state:guest'); LS.del('sda:guest'); indexedDB.deleteDatabase('sda-guest'); toast('Your earlier work is now in your account.'); } if (['home', 'learn', 'art', 'progress'].includes(ROUTE[0])) render(); }
}
ACT.logout = async () => { if (Cloud.on) { clearTimeout(Cloud._t); if (LS.get('sda:dirty:' + USER.id)) await Cloud.sendState(); await Cloud.sb.auth.signOut({ scope: 'local' }); } LS.del('sda:guest'); USER = { id: 'guest', guest: true }; S = FRESH(); ART = []; LMODE = 'in'; history.replaceState(null, '', location.pathname); loginView(); };
ACT.newPass = () => modal(mhead('Choose a new password') + `<label class="f">New password<input type="password" id="np" autocomplete="new-password" minlength="8"></label><p class="err" id="np-e" role="alert"></p><button class="btn p" data-act="setPass">Save password</button>`);
ACT.setPass = async () => { const v = $('#np').value; if (v.length < 8) return $('#np-e').textContent = 'Use at least 8 characters.'; const { error } = await Cloud.sb.auth.updateUser({ password: v }); if (error) $('#np-e').textContent = error.message; else { closeModal(); toast('Password changed.'); } };
