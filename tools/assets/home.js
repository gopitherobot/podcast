/* Home page: dashboard, Primary/Final segment tabs, per-topic badges, filters, backup. */
(function () {
  const P = window.PStore, M = window.META;
  const $ = s => document.querySelector(s);
  const cards = Array.from(document.querySelectorAll('.tc'));
  const status = id => {
    const r = P.peek(id), d = (M[id] || {}).d || 1;
    return { r, listened: (r.listens || 0) > 0, prog: !r.listens && ((r.pos || 0) > 5 || (r.secs || 0) > 30), revs: (r.revisions || []).length, frac: Math.min(1, (r.pos || 0) / d) };
  };
  function paint() {
    let heard = 0, listens = 0, revised = 0, revs = 0, secs = 0, prog = 0;
    const segStats = {};
    cards.forEach(c => {
      const id = c.dataset.id, s = status(id), seg = (M[id] || {}).s;
      segStats[seg] = segStats[seg] || { n: 0, heard: 0 };
      segStats[seg].n++;
      if (s.listened) { heard++; segStats[seg].heard++; }
      listens += s.r.listens || 0; revs += s.revs; if (s.revs) revised++; secs += s.r.secs || 0; if (s.prog) prog++;
      const b = [];
      if (s.r.listens) b.push(`<span class="b l">🎧 ${s.r.listens}×</span>`);
      else if (s.prog) b.push(`<span class="b n">▶ in progress</span>`);
      if (s.revs) b.push(`<span class="b r">📝 ${s.revs} revision${s.revs > 1 ? 's' : ''}</span>`);
      const last = Math.max(s.r.lastAt || 0, ...(s.r.revisions || [0]));
      if (last) b.push(`<span class="b">${P.fmtDate(last)}</span>`);
      c.querySelector('.badges').innerHTML = b.join('');
      c.querySelector('.bar i').style.width = (s.listened ? 100 : s.frac * 100) + '%';
      c.dataset.st = [s.listened ? 'heard' : '', s.prog ? 'prog' : '', !s.listened && !s.prog ? 'new' : '', s.revs ? 'rev' : (s.listened ? 'unrev' : ''), c.textContent.includes('notes') ? 'notes' : ''].join(' ');
    });
    const N = cards.length;
    $('#d-heard').textContent = heard + '/' + N; $('#d-heard-bar').style.width = (heard / N * 100) + '%';
    $('#d-listens').textContent = listens; $('#d-revised').textContent = revised; $('#d-revs').textContent = revs;
    $('#d-time').textContent = P.fmtDur(secs); $('#d-prog').textContent = prog;
    document.querySelectorAll('.segtab').forEach(t => { const s = segStats[t.dataset.seg] || { n: 1, heard: 0 }; t.querySelector('.segp').textContent = s.heard + '/' + s.n + ' listened'; t.querySelector('.pb i').style.width = (s.heard / s.n * 100) + '%'; });
    document.querySelectorAll('.cat').forEach(sec => { const cs = Array.from(sec.querySelectorAll('.tc')); sec.querySelector('.cnt').textContent = cs.filter(c => c.dataset.st.includes('heard')).length + '/' + cs.length; });
    const last = P.state.last;
    if (last && last.href) {
      const a = $('#cont'); a.style.display = 'block'; a.href = last.href;
      a.innerHTML = '▶ Continue listening: <b></b> <span style="opacity:.75"></span>';
      a.querySelector('b').textContent = last.title;
      a.querySelector('span').textContent = '· ' + last.seg + ' · at ' + Math.floor(last.t / 60) + ':' + String(Math.floor(last.t % 60)).padStart(2, '0');
    }
    apply();
  }
  /* segment tabs */
  function showSeg(id) {
    document.querySelectorAll('.segtab').forEach(t => t.classList.toggle('on', t.dataset.seg === id));
    document.querySelectorAll('.segpane').forEach(p => p.classList.toggle('hidden', p.dataset.seg !== id && id !== 'all'));
    P.setPref('homeSeg', id); if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  }
  document.querySelectorAll('.segtab').forEach(t => t.addEventListener('click', () => showSeg(t.dataset.seg)));
  /* filters */
  const f = $('#filter'), sh = $('#show');
  function apply() {
    const q = f.value.trim().toLowerCase(), m = sh.value;
    cards.forEach(c => {
      const txt = (c.textContent + ' ' + c.closest('.cat').querySelector('h3').textContent).toLowerCase();
      const ok = (!q || txt.includes(q)) && (m === 'all' || (c.dataset.st || '').split(' ').includes(m));
      c.classList.toggle('hidden', !ok);
    });
    document.querySelectorAll('.cat').forEach(s => s.classList.toggle('hidden', !s.querySelector('.tc:not(.hidden)')));
    if (q) document.querySelectorAll('.segpane').forEach(p => p.classList.remove('hidden'));
    else showSeg(curSeg());
  }
  const curSeg = () => (location.hash || '').slice(1) || P.pref('homeSeg', 'primary');
  f.addEventListener('input', apply); sh.addEventListener('change', apply);
  /* backup */
  $('#exp').addEventListener('click', () => {
    const blob = new Blob([P.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'podcast-progress-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
  });
  $('#imp').addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try { P.importJSON(await file.text(), true); $('#bmsg').textContent = 'Imported and merged.'; paint(); }
    catch (err) { $('#bmsg').textContent = 'Could not import: ' + err.message; }
  });
  window.addEventListener('pageshow', () => { P.reload(); paint(); });
  showSeg(curSeg()); paint();
})();
