/* Progress store shared by every page.
   Guest progress lives in localStorage "podcast:v1". A signed-in user's progress lives in "podcast:v1:<uid>"
   and is synced to the server (see auth.js) as one JSON document per user.
   state = { v:1, prefs:{}, last:{id,title,seg,href,t,at}, topics:{ "<seg>/<slug>": {pos, listens, secs, since, revisions:[ts], first, lastAt} } } */
window.PStore = (function () {
  const BASE = 'podcast:v1';
  let key = BASE, S, listeners = [], dirtyTimer = null;
  function blank() { return { v: 1, prefs: {}, topics: {} }; }
  function norm(o) { o = o && typeof o === 'object' ? o : {}; o.v = 1; o.prefs = o.prefs || {}; o.topics = o.topics || {}; return o; }
  function read(k) { try { return norm(JSON.parse(localStorage.getItem(k))); } catch (e) { return blank(); } }
  function load() { S = read(key); return S; }
  function save(silent) {
    S.updated = Date.now();
    try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) {}
    if (!silent) { clearTimeout(dirtyTimer); dirtyTimer = setTimeout(() => listeners.forEach(f => f(S)), 1500); }
  }
  function mergeInto(dst, inc) {
    inc = norm(JSON.parse(JSON.stringify(inc || {})));
    for (const [id, t] of Object.entries(inc.topics)) {
      const c = dst.topics[id] || (dst.topics[id] = { pos: 0, listens: 0, secs: 0, revisions: [] });
      const newer = (t.lastAt || 0) > (c.lastAt || 0) || (t.updatedAt || 0) > (c.updatedAt || 0);
      c.listens = Math.max(c.listens || 0, t.listens || 0);
      c.secs = Math.max(c.secs || 0, t.secs || 0);
      c.since = Math.max(c.since || 0, t.since || 0);
      if (newer) { c.pos = t.pos || 0; }
      c.revisions = Array.from(new Set([...(c.revisions || []), ...(t.revisions || [])])).sort((a, b) => a - b);
      const hist = {}; [...(c.confHist || []), ...(t.confHist || [])].forEach(h => { hist[h[0]] = h; });
      c.confHist = Object.values(hist).sort((a, b) => a[0] - b[0]);
      if (c.confHist.length) c.conf = c.confHist[c.confHist.length - 1][1]; else if (t.conf) c.conf = t.conf;
      const th = {}; [...(c.testHist || []), ...(t.testHist || [])].forEach(h => { th[h[0]] = h; });
      c.testHist = Object.values(th).sort((a, b) => a[0] - b[0]);
      if (t.tests) { c.tests = c.tests || {}; for (const [q, x] of Object.entries(t.tests)) if (!c.tests[q] || x.at > c.tests[q].at) c.tests[q] = x; }
      if (t.mcq) { c.mcq = c.mcq || {}; for (const [q, x] of Object.entries(t.mcq)) if (!c.mcq[q] || x.at > c.mcq[q].at) c.mcq[q] = x; }
      // spaced repetition: keep the schedule from whichever side reviewed last
      const lastRev = a => Math.max(0, ...((a.revisions || [0])));
      if (t.due && (!c.due || lastRev(t) > lastRev(c) || (lastRev(t) === lastRev(c) && t.due < c.due))) { c.due = t.due; c.stage = t.stage; }
      const f = Math.min(c.first || Infinity, t.first || Infinity); if (isFinite(f)) c.first = f;
      c.lastAt = Math.max(c.lastAt || 0, t.lastAt || 0);
    }
    if (inc.marks) {
      dst.marks = dst.marks || {};
      for (const [id, m] of Object.entries(inc.marks)) {
        const d = dst.marks[id] = dst.marks[id] || {};
        for (const [k, x] of Object.entries(m)) if (!d[k] || (x.at || 0) > (d[k].at || 0)) d[k] = x;
      }
    }
    if (inc.cards) {
      dst.cards = dst.cards || {};
      for (const [k, x] of Object.entries(inc.cards)) if (!dst.cards[k] || (x.last || 0) > (dst.cards[k].last || 0)) dst.cards[k] = x;
    }
    if (inc.last && (!dst.last || (inc.last.at || 0) > (dst.last.at || 0))) dst.last = inc.last;
    dst.prefs = Object.assign({}, inc.prefs, dst.prefs);
    if (inc.prefs && inc.prefs.examDate && !dst.prefs.examDate) dst.prefs.examDate = inc.prefs.examDate;
    return dst;
  }
  load();
  window.addEventListener('storage', e => { if (e.key === key) load(); });
  const api = {
    get state() { return S; },
    get key() { return key; },
    topic(id) { return S.topics[id] || (S.topics[id] = { pos: 0, listens: 0, secs: 0, revisions: [] }); },
    peek(id) { return S.topics[id] || { pos: 0, listens: 0, secs: 0, revisions: [] }; },
    pref(k, d) { return k in S.prefs ? S.prefs[k] : d; },
    setPref(k, v) { S.prefs[k] = v; save(true); },
    save, reload: load,
    onChange(f) { listeners.push(f); },
    /* switch to a user's store (uid) or back to guest (null) */
    useUser(uid, takeGuest) {
      key = uid ? BASE + ':' + uid : BASE; load();
      if (uid && takeGuest) { const g = read(BASE); mergeInto(S, g); localStorage.removeItem(BASE); save(true); }
    },
    guestHasProgress() { const g = read(BASE); return Object.values(g.topics).some(t => t.listens || t.secs > 30 || (t.revisions || []).length) || Object.keys(g.marks || {}).length > 0; },
    merge(inc) { mergeInto(S, inc); save(true); },
    exportJSON() { return JSON.stringify(S, null, 1); },
    importJSON(txt) { const inc = JSON.parse(txt); if (!inc || !inc.topics) throw new Error('Not a progress file'); mergeInto(S, inc); save(); },
    fmtDate(ts) { if (!ts) return ''; return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); },
    fmtDur(s) { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ' h ' + m + ' min' : m + ' min'; },
  };
  return api;
})();
