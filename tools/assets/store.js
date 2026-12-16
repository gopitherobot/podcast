/* Progress store shared by every page. One localStorage object so it can be exported/imported as a single file.
   state = { v:1, prefs:{...}, last:{id,title,seg,t,at}, topics:{ "<seg>/<slug>": {pos, listens, secs, revisions:[ts], first, lastAt} } } */
window.PStore = (function () {
  const KEY = 'podcast:v1';
  let S;
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
    S.v = 1; S.prefs = S.prefs || {}; S.topics = S.topics || {};
    return S;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  load();
  window.addEventListener('storage', e => { if (e.key === KEY) load(); });
  const api = {
    get state() { return S; },
    topic(id) { return S.topics[id] || (S.topics[id] = { pos: 0, listens: 0, secs: 0, revisions: [] }); },
    peek(id) { return S.topics[id] || { pos: 0, listens: 0, secs: 0, revisions: [] }; },
    pref(k, d) { return k in S.prefs ? S.prefs[k] : d; },
    setPref(k, v) { S.prefs[k] = v; save(); },
    save,
    reload: load,
    exportJSON() { return JSON.stringify(S, null, 1); },
    importJSON(txt, merge) {
      const inc = JSON.parse(txt);
      if (!inc || typeof inc !== 'object' || !inc.topics) throw new Error('Not a progress file');
      if (!merge) { S = inc; }
      else {
        for (const [id, t] of Object.entries(inc.topics)) {
          const c = api.topic(id);
          c.listens = Math.max(c.listens || 0, t.listens || 0);
          c.secs = Math.max(c.secs || 0, t.secs || 0);
          c.pos = Math.max(c.pos || 0, t.pos || 0);
          c.revisions = Array.from(new Set([...(c.revisions || []), ...(t.revisions || [])])).sort();
          c.first = Math.min(c.first || Infinity, t.first || Infinity); if (!isFinite(c.first)) delete c.first;
          c.lastAt = Math.max(c.lastAt || 0, t.lastAt || 0);
        }
        if (inc.last && (!S.last || inc.last.at > S.last.at)) S.last = inc.last;
      }
      save(); load();
    },
    fmtDate(ts) { if (!ts) return ''; const d = new Date(ts); return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); },
    fmtDur(s) { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ' h ' + m + ' min' : m + ' min'; },
  };
  return api;
})();
