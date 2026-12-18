/* Accounts + progress sync via Supabase (Auth REST + PostgREST), no external library.
   Configure in assets/config.js: window.PODCAST_CONFIG = { supabaseUrl, supabaseAnonKey }.
   Without config the site runs in guest mode (progress kept in this browser only). */
window.PAuth = (function () {
  const C = window.PODCAST_CONFIG || {}, P = window.PStore;
  const URL_ = (C.supabaseUrl || '').replace(/\/$/, ''), KEY = C.supabaseAnonKey || C.supabasePublishableKey || '';
  const enabled = !!(URL_ && KEY);
  const SK = 'podcast:auth';
  let sess = null, syncState = 'idle', lastSync = 0, pushTimer = null;
  try { sess = JSON.parse(localStorage.getItem(SK)); } catch (e) {}
  const user = () => sess && sess.user;
  const name = () => { const u = user(); return u ? ((u.user_metadata && u.user_metadata.name) || u.email.split('@')[0]) : ''; };
  if (enabled && user()) P.useUser(user().id);            // must happen before page scripts read progress
  else if (user() && !enabled) { sess = null; }

  async function req(path, opts = {}, auth = true) {
    const h = Object.assign({ apikey: KEY, 'Content-Type': 'application/json' }, opts.headers || {});
    if (auth && sess) h.Authorization = 'Bearer ' + sess.access_token;
    const r = await fetch(URL_ + path, Object.assign({}, opts, { headers: h }));
    const txt = await r.text(); let body = null; try { body = txt ? JSON.parse(txt) : null; } catch (e) { body = txt; }
    if (!r.ok) { const m = (body && (body.msg || body.message || body.error_description || body.error)) || ('HTTP ' + r.status); const err = new Error(m); err.status = r.status; throw err; }
    return body;
  }
  function setSession(b) {
    sess = { access_token: b.access_token, refresh_token: b.refresh_token, expires_at: Date.now() + (b.expires_in || 3600) * 1000, user: b.user };
    localStorage.setItem(SK, JSON.stringify(sess));
  }
  async function fresh() {
    if (!sess) return false;
    if (Date.now() < sess.expires_at - 60000) return true;
    try { setSession(await req('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: sess.refresh_token }) }, false)); return true; }
    catch (e) { if (e.status === 400 || e.status === 401) { signOutLocal(); } return false; }
  }
  function emit() { document.dispatchEvent(new CustomEvent('podcast:auth', { detail: { user: user(), syncState, lastSync } })); paintUI(); }

  /* ---------- sync ---------- */
  async function pull() {
    if (!(await fresh())) return;
    syncState = 'syncing'; emit();
    try {
      const rows = await req('/rest/v1/progress?select=data,updated_at&user_id=eq.' + user().id);
      if (rows && rows[0] && rows[0].data) P.merge(rows[0].data);
      await push(true);
      syncState = 'ok'; lastSync = Date.now();
      document.dispatchEvent(new CustomEvent('podcast:synced'));
    } catch (e) { syncState = 'error'; console.warn('sync', e); }
    emit();
  }
  async function push(inner) {
    if (!(await fresh())) return;
    if (!inner) { syncState = 'syncing'; emit(); }
    try {
      await req('/rest/v1/progress?on_conflict=user_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({ user_id: user().id, display_name: name(), data: P.state, updated_at: new Date().toISOString() }) });
      if (!inner) { syncState = 'ok'; lastSync = Date.now(); }
    } catch (e) { if (!inner) syncState = 'error'; else throw e; console.warn('push', e); }
    if (!inner) emit();
  }
  P.onChange(() => { if (enabled && user()) { clearTimeout(pushTimer); pushTimer = setTimeout(() => push(false), 500); } });
  window.addEventListener('pagehide', () => {
    if (!(enabled && user() && sess && Date.now() < sess.expires_at)) return;
    try {   // best-effort final save when leaving the page
      fetch(URL_ + '/rest/v1/progress?on_conflict=user_id', { method: 'POST', keepalive: true,
        headers: { apikey: KEY, Authorization: 'Bearer ' + sess.access_token, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({ user_id: user().id, display_name: name(), data: P.state, updated_at: new Date().toISOString() }) });
    } catch (e) {}
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && enabled && user() && Date.now() - lastSync > 60000) pull(); });

  /* ---------- account actions ---------- */
  async function signIn(email, password, takeGuest) {
    const b = await req('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) }, false);
    setSession(b); P.useUser(b.user.id, takeGuest); await pull(); return b.user;
  }
  async function signUp(email, password, nm, takeGuest) {
    const b = await req('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ email, password, data: { name: nm } }) }, false);
    if (b && b.access_token) { setSession(b); P.useUser(b.user.id, takeGuest); await pull(); return { user: b.user }; }
    return { confirm: true };          // email confirmation required
  }
  async function forgot(email) {
    const redirect = location.href.split('#')[0].replace(/[^/]*$/, '') ;
    await req('/auth/v1/recover', { method: 'POST', body: JSON.stringify({ email, redirect_to: redirect }) }, false);
  }
  async function setPassword(pw) { await fresh(); const b = await req('/auth/v1/user', { method: 'PUT', body: JSON.stringify({ password: pw }) }); sess.user = b; localStorage.setItem(SK, JSON.stringify(sess)); }
  function signOutLocal() { sess = null; localStorage.removeItem(SK); P.useUser(null); }
  async function signOut() {
    try { if (sess) await req('/auth/v1/logout', { method: 'POST' }); } catch (e) {}
    signOutLocal(); location.reload();
  }
  /* magic-link / recovery / confirmation redirects come back with #access_token=... */
  (function handleRedirect() {
    if (!enabled || !location.hash.includes('access_token=')) return;
    const q = new URLSearchParams(location.hash.slice(1));
    const at = q.get('access_token'), rt = q.get('refresh_token'), type = q.get('type');
    history.replaceState(null, '', location.pathname + location.search);
    sess = { access_token: at, refresh_token: rt, expires_at: Date.now() + (+q.get('expires_in') || 3600) * 1000, user: null };
    req('/auth/v1/user').then(u => { sess.user = u; localStorage.setItem(SK, JSON.stringify(sess)); P.useUser(u.id, true);
      if (type === 'recovery') openModal('reset'); return pull(); }).then(() => location.reload()).catch(() => signOutLocal());
  })();

  /* ---------- UI: account button + modal ---------- */
  function paintUI() {
    const slot = document.getElementById('acct'); if (!slot) return;
    if (!enabled) { slot.innerHTML = '<span class="acct-guest" title="Progress is saved in this browser">Guest</span>'; return; }
    if (!user()) { slot.innerHTML = '<button class="acct-btn" id="acct-open">Sign in</button>'; slot.querySelector('button').onclick = () => openModal('in'); return; }
    const st = { syncing: '⟳ syncing…', ok: '✓ synced', error: '⚠ offline', idle: '' }[syncState];
    const ini = name().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    slot.innerHTML = `<button class="acct-btn acct-user" id="acct-menu"><span class="av">${ini}</span><span class="nm"></span><span class="sy">${st}</span></button>
      <div class="acct-pop" hidden><div class="who"></div><button data-a="sync">Sync now</button><button data-a="pw">Change password</button><button data-a="out">Sign out</button></div>`;
    slot.querySelector('.nm').textContent = name(); slot.querySelector('.who').textContent = user().email;
    const pop = slot.querySelector('.acct-pop');
    slot.querySelector('#acct-menu').onclick = e => { e.stopPropagation(); pop.hidden = !pop.hidden; };
    document.addEventListener('click', () => { pop.hidden = true; }, { once: true });
    pop.querySelector('[data-a=sync]').onclick = () => pull();
    pop.querySelector('[data-a=pw]').onclick = () => openModal('reset');
    pop.querySelector('[data-a=out]').onclick = () => signOut();
  }
  function openModal(mode) {
    let m = document.getElementById('auth-modal');
    if (!m) {
      m = document.createElement('div'); m.id = 'auth-modal';
      m.innerHTML = `<div class="am-box" role="dialog" aria-modal="true"><button class="am-x" aria-label="Close">×</button>
        <div class="am-tabs"><button data-m="in">Sign in</button><button data-m="up">Create account</button></div>
        <form autocomplete="on"><h3></h3>
          <label class="f-name">Name<input name="name" autocomplete="name"></label>
          <label class="f-email">Email<input name="email" type="email" autocomplete="email" required></label>
          <label class="f-pw">Password<input name="pw" type="password" minlength="6" autocomplete="current-password"></label>
          <label class="f-guest chk"><input type="checkbox" name="guest" checked> Add the progress saved in this browser to my account</label>
          <div class="am-msg"></div><button class="am-go" type="submit"></button>
          <a href="#" class="am-forgot">Forgot password?</a></form></div>`;
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m) m.hidden = true; });
      m.querySelector('.am-x').onclick = () => { m.hidden = true; };
      m.querySelectorAll('.am-tabs button').forEach(b => b.onclick = () => openModal(b.dataset.m));
      m.querySelector('.am-forgot').onclick = e => { e.preventDefault(); openModal('forgot'); };
      m.querySelector('form').onsubmit = async e => {
        e.preventDefault(); const f = e.target, md = m.dataset.mode, msg = m.querySelector('.am-msg'), go = m.querySelector('.am-go');
        msg.className = 'am-msg'; msg.textContent = ''; go.disabled = true;
        try {
          if (md === 'in') { await signIn(f.email.value.trim(), f.pw.value, f.guest.checked); location.reload(); }
          else if (md === 'up') {
            if (!f.name.value.trim()) throw new Error('Please enter your name');
            const r = await signUp(f.email.value.trim(), f.pw.value, f.name.value.trim(), f.guest.checked);
            if (r.confirm) { msg.className = 'am-msg ok'; msg.textContent = 'Check your email and click the confirmation link, then sign in.'; }
            else location.reload();
          } else if (md === 'forgot') { await forgot(f.email.value.trim()); msg.className = 'am-msg ok'; msg.textContent = 'If that email has an account, a reset link is on its way.'; }
          else if (md === 'reset') { if (f.pw.value.length < 6) throw new Error('At least 6 characters'); await setPassword(f.pw.value); msg.className = 'am-msg ok'; msg.textContent = 'Password updated.'; }
        } catch (err) { msg.className = 'am-msg err'; msg.textContent = err.message === 'Invalid login credentials' ? 'Wrong email or password.' : err.message; }
        go.disabled = false;
      };
    }
    m.dataset.mode = mode; m.hidden = false;
    const titles = { in: 'Sign in to track your progress', up: 'Create your account', forgot: 'Reset your password', reset: 'Set a new password' };
    const btns = { in: 'Sign in', up: 'Create account', forgot: 'Send reset link', reset: 'Save password' };
    m.querySelector('h3').textContent = titles[mode]; m.querySelector('.am-go').textContent = btns[mode];
    m.querySelectorAll('.am-tabs button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
    m.querySelector('.am-tabs').hidden = mode === 'reset';
    const show = (c, on) => { m.querySelector(c).hidden = !on; };
    show('.f-name', mode === 'up'); show('.f-email', mode !== 'reset'); show('.f-pw', mode !== 'forgot');
    show('.f-guest', (mode === 'in' || mode === 'up') && P.guestHasProgress()); show('.am-forgot', mode === 'in');
    m.querySelector('[name=pw]').required = mode !== 'forgot';
    m.querySelector('[name=email]').required = mode !== 'reset';
    m.querySelector('[name=pw]').autocomplete = mode === 'in' ? 'current-password' : 'new-password';
    m.querySelector('.am-msg').textContent = '';
    setTimeout(() => { const i = m.querySelector(mode === 'reset' ? '[name=pw]' : mode === 'up' ? '[name=name]' : '[name=email]'); if (i) i.focus(); }, 30);
  }
  document.addEventListener('DOMContentLoaded', () => { paintUI(); if (enabled && user()) pull(); });
  if (document.readyState !== 'loading') { paintUI(); if (enabled && user()) pull(); }
  return { enabled, user, name, pull, push, openModal, signOut };
})();
