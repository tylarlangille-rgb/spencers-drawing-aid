/* Start: restore a login, continue as a guest, or show the login screen. */
(async () => {
  $('#shared').innerHTML = SHARED;
  if (Cloud.init()) { try { const { data } = await Cloud.sb.auth.getSession(); if (data.session) return enterUser(data.session.user); } catch (e) { console.warn('Session not restored', e); } }
  if (LS.get('sda:guest')) return enter({ id: 'guest', guest: true });
  loginView();
})();
