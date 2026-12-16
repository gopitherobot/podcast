/* Home: exam plan, due reviews, dashboard, Primary/Final tabs, per-topic badges, filters, backup. */
(function () {
  const P = window.PStore, A = window.PApp, C = window.CATALOG;
  const $ = s => document.querySelector(s);
  const byId = Object.fromEntries(C.topics.map(t => [t.id, t]));
  const cards = Array.from(document.querySelectorAll('.tc'));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const status = id => {
    const r = P.peek(id), d = (byId[id] || {}).dur || 1;
    return { r, listened: (r.listens || 0) > 0, prog: !r.listens && ((r.pos || 0) > 5 || (r.secs || 0) > 30), revs: (r.revisions || []).length, frac: Math.min(1, (r.pos || 0) / d) };
  };

  function paintPlan() {
    const e = A.exam(), box = $('#plan');
    if (!e) {
      box.innerHTML = `<div class="plan-empty"><b>⏳ Set your exam date</b> to get a countdown and a daily topic target. <input type="date" id="ex-date"> <input id="ex-name" placeholder="Exam name, e.g. EDAIC Part 2" value="${esc(P.pref('examName', ''))}"> <button class="pill on" id="ex-save">Save</button></div>`;
    } else {
      const pctH = Math.round(e.heard / e.all * 100), pctR = Math.round(e.revised / e.all * 100);
      const met = e.doneToday >= e.perDay;
      box.innerHTML = `<div class="plan-grid">
        <div class="cd"><div class="cd-n">${e.days > 0 ? e.days : 0}</div><div class="cd-l">days to ${esc(e.name)}<br><span>${new Date(e.date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span></div></div>
        <div class="tgt"><div class="tgt-h">Daily target</div>
          <div class="tgt-row"><span>🎧 New topics</span><b class="${met ? 'ok' : ''}">${e.doneToday}/${e.perDay}</b><span class="mut">today · ${e.all - e.heard} left</span></div>
          <div class="tgt-row"><span>📝 First revisions</span><b>${e.revPerDay}/day</b><span class="mut">${e.all - e.revised} topics never revised</span></div>
          <div class="tgt-row"><span>🔁 Reviews due</span><b>${A.srs.dueList().length}</b><span class="mut">spaced repetition</span></div></div>
        <div class="cov"><div class="tgt-h">Coverage</div><div class="cov-row">Listened ${pctH}%<div class="pb"><i style="width:${pctH}%"></i></div></div><div class="cov-row">Revised ${pctR}%<div class="pb"><i style="width:${pctR}%;background:#a78bfa"></i></div></div>
          <button class="pill" id="ex-edit">Change exam date</button></div></div>`;
    }
    const sv = $('#ex-save'); if (sv) { $('#ex-date').value = P.pref('examDate', ''); sv.onclick = () => { const d = $('#ex-date').value; if (!d) return; P.setPref('examDate', d); P.setPref('examName', $('#ex-name').value.trim() || 'Exam'); P.save(); paintPlan(); A.paintMini(); }; }
    const ed = $('#ex-edit'); if (ed) ed.onclick = () => { P.setPref('examDate', ''); paintPlan(); };
  }

  function paintDue() {
    const due = A.srs.dueList(), box = $('#due');
    if (!due.length) { box.innerHTML = ''; box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<div class="due-h">🔁 Due for review today <span>${due.length}</span><a href="study.html">Open study hub →</a></div><div class="due-list">` +
      due.slice(0, 12).map(d => { const t = byId[d.id]; if (!t) return ''; return `<a href="${t.href}" class="due-i" style="--c:${t.color}"><span>${esc(t.title)}</span><em>${t.segName} · ${d.overdue > 0 ? d.overdue + 'd overdue' : 'today'}${d.r.conf ? ' · ' + '★'.repeat(d.r.conf) : ''}</em></a>`; }).join('') +
      (due.length > 12 ? `<a href="study.html" class="due-i more">+${due.length - 12} more</a>` : '') + '</div>';
  }

  function paint() {
    let heard = 0, listens = 0, revised = 0, revs = 0, secs = 0, prog = 0;
    const segStats = {};
    cards.forEach(c => {
      const id = c.dataset.id, s = status(id), seg = byId[id].seg;
      const ss = segStats[seg] = segStats[seg] || { n: 0, heard: 0 };
      ss.n++; if (s.listened) { heard++; ss.heard++; }
      listens += s.r.listens || 0; revs += s.revs; if (s.revs) revised++; secs += s.r.secs || 0; if (s.prog) prog++;
      const b = [];
      if (s.r.listens) b.push(`<span class="b l">🎧 ${s.r.listens}×</span>`); else if (s.prog) b.push('<span class="b n">▶ in progress</span>');
      if (s.revs) b.push(`<span class="b r">📝 ${s.revs}</span>`);
      if (s.r.conf) b.push(`<span class="b c" title="Confidence">${'★'.repeat(s.r.conf)}</span>`);
      const lbl = A.srs.label(s.r); if (lbl) b.push(`<span class="b ${/overdue|today/.test(lbl) ? 'd' : ''}">${lbl.replace('review ', '🔁 ')}</span>`);
      c.querySelector('.badges').innerHTML = b.join('');
      c.querySelector('.bar i').style.width = (s.listened ? 100 : s.frac * 100) + '%';
      const tags = [s.listened ? 'heard' : (s.prog ? 'prog' : 'new')];
      if (s.revs) tags.push('rev'); else if (s.listened) tags.push('unrev');
      if (/overdue|today/.test(lbl)) tags.push('due');
      if (s.r.conf && s.r.conf <= 2) tags.push('weak');
      if (byId[id].notes) tags.push('notes');
      c.dataset.st = tags.join(' ');
    });
    const N = cards.length;
    $('#d-heard').textContent = heard + '/' + N; $('#d-heard-bar').style.width = (heard / N * 100) + '%';
    $('#d-listens').textContent = listens; $('#d-revised').textContent = revised; $('#d-revs').textContent = revs;
    $('#d-time').textContent = P.fmtDur(secs); $('#d-prog').textContent = prog;
    document.querySelectorAll('.segtab').forEach(t => { const s = segStats[t.dataset.seg] || { n: 1, heard: 0 }; t.querySelector('.segp').textContent = s.heard + '/' + s.n + ' listened'; t.querySelector('.pb i').style.width = (s.heard / s.n * 100) + '%'; });
    document.querySelectorAll('.cat').forEach(sec => { const cs = Array.from(sec.querySelectorAll('.tc')); sec.querySelector('.cnt').textContent = cs.filter(c => c.dataset.st.includes('heard')).length + '/' + cs.length; });
    const last = P.state.last, a = $('#cont');
    if (last && last.href && byId[last.id]) { a.style.display = 'block'; a.href = last.href; a.innerHTML = '▶ Continue: <b></b> <span style="opacity:.75"></span>'; a.querySelector('b').textContent = last.title; a.querySelector('span').textContent = '· ' + last.seg + ' · at ' + Math.floor(last.t / 60) + ':' + String(Math.floor(last.t % 60)).padStart(2, '0'); }
    else a.style.display = 'none';
    const nx = C.topics.find(t => !(P.peek(t.id).listens) && !(P.peek(t.id).pos > 5) && t.seg === curSeg()) || C.topics.find(t => !P.peek(t.id).listens);
    const nb = $('#next-new'); if (nx) { nb.style.display = 'block'; nb.href = nx.href; nb.innerHTML = '🆕 Next new topic: <b></b>'; nb.querySelector('b').textContent = nx.title + ' (' + nx.segName + ')'; } else nb.style.display = 'none';
    paintPlan(); paintDue(); apply();
  }
  function showSeg(id) {
    document.querySelectorAll('.segtab').forEach(t => t.classList.toggle('on', t.dataset.seg === id));
    document.querySelectorAll('.segpane').forEach(p => p.classList.toggle('hidden', p.dataset.seg !== id));
    P.setPref('homeSeg', id); if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  }
  const curSeg = () => { const h = (location.hash || '').slice(1); return C.segs.some(s => s.id === h) ? h : P.pref('homeSeg', C.segs[0].id); };
  document.querySelectorAll('.segtab').forEach(t => t.addEventListener('click', () => { showSeg(t.dataset.seg); apply(); }));
  const f = $('#filter'), sh = $('#show');
  function apply() {
    const q = f.value.trim().toLowerCase(), m = sh.value;
    cards.forEach(c => {
      const txt = (c.textContent + ' ' + c.closest('.cat').querySelector('h3').textContent).toLowerCase();
      c.classList.toggle('hidden', !((!q || txt.includes(q)) && (m === 'all' || (c.dataset.st || '').split(' ').includes(m))));
    });
    document.querySelectorAll('.cat').forEach(s => s.classList.toggle('hidden', !s.querySelector('.tc:not(.hidden)')));
    if (q || m !== 'all') document.querySelectorAll('.segpane').forEach(p => p.classList.remove('hidden')); else showSeg(curSeg());
  }
  f.addEventListener('input', apply); sh.addEventListener('change', apply);
  $('#exp').addEventListener('click', () => {
    const blob = new Blob([P.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'podcast-progress-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
  });
  $('#imp').addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try { P.importJSON(await file.text()); $('#bmsg').textContent = 'Imported and merged.'; paint(); } catch (err) { $('#bmsg').textContent = 'Could not import: ' + err.message; }
  });
  window.addEventListener('pageshow', () => { P.reload(); paint(); });
  document.addEventListener('podcast:synced', paint);
  showSeg(curSeg()); paint();
})();
