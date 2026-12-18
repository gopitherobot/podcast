/* Study hub: due reviews, cross-topic flashcards, bookmarks & highlights, self-test results, confidence map. */
(function () {
  const P = window.PStore, A = window.PApp, C = window.CATALOG, CARDS = window.ALLCARDS || {};
  const $ = s => document.querySelector(s);
  const byId = Object.fromEntries(C.topics.map(t => [t.id, t]));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = t => { t = Math.max(0, t || 0); return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); };
  function tab(id) { document.querySelectorAll('.stab').forEach(b => b.classList.toggle('on', b.dataset.t === id)); document.querySelectorAll('.spane').forEach(p => p.hidden = p.id !== id); P.setPref('studyTab', id); history.replaceState(null, '', '#' + id); render(id); }
  document.querySelectorAll('.stab').forEach(b => b.onclick = () => tab(b.dataset.t));
  const tlink = (id, extra) => { const t = byId[id]; return t ? `<a href="${t.href}${extra || ''}" style="--c:${t.color}" class="tl">${esc(t.title)}<em>${t.segName} · ${esc(t.cat)}</em></a>` : ''; };

  function render(id) {
    if (id === 'due') {
      const due = A.srs.dueList();
      const soon = Object.entries(P.state.topics).filter(([, r]) => r.due && r.due > A.startOfDay(Date.now()) + A.DAY - 1).sort((a, b) => a[1].due - b[1].due).slice(0, 15);
      $('#due').innerHTML = `<p class="mut">Topics come back for review after 1, 3, 7, 30 and 60 days. Low confidence (1–2★) sends a topic back to tomorrow, and 4–5★ moves it to the next interval. Log a revision on the topic page to reschedule it.</p>` +
        (due.length ? `<h3>Due now (${due.length})</h3><div class="rows">` + due.map(d => `<div class="row">${tlink(d.id)}<span class="b ${d.overdue > 0 ? 'd' : ''}">${d.overdue > 0 ? d.overdue + ' days overdue' : 'due today'}</span>${d.r.conf ? `<span class="b c">${'★'.repeat(d.r.conf)}</span>` : ''}<span class="b">${(d.r.revisions || []).length} revisions</span></div>`).join('') + '</div>' : '<div class="empty">🎉 Nothing due today. Listen to new topics, or test yourself.</div>') +
        (soon.length ? `<h3>Coming up</h3><div class="rows">` + soon.map(([id, r]) => `<div class="row">${tlink(id)}<span class="b">${A.srs.label(r)}</span></div>`).join('') + '</div>' : '');
    }
    if (id === 'cards') cardsHub();
    if (id === 'mcq') mcqHub();
    if (id === 'marks') {
      const M = P.state.marks || {}; const ids = Object.keys(M).filter(k => Object.keys(M[k]).length);
      const fl = P.pref('markFilter', 'all');
      $('#marks').innerHTML = `<div class="mfilter">${['all', 'b', 'y', 'g', 'p', 'n'].map(k => `<button class="pill ${fl === k ? 'on' : ''}" data-f="${k}">${{ all: 'All', b: '🔖 Bookmarks', y: '🟨', g: '🟩', p: '🟪', n: '📝 Notes' }[k]}</button>`).join('')}</div>` +
        (ids.length ? ids.map(id => {
          const items = Object.entries(M[id]).filter(([, x]) => fl === 'all' || (fl === 'b' && x.b) || (fl === 'n' && x.n) || x.h === fl).sort((a, b) => a[0] - b[0]);
          if (!items.length) return '';
          return `<div class="mgroup">${tlink(id)}` + items.map(([k, x]) => `<a class="mk ${x.h ? 'hl-' + x.h : ''}" href="${byId[id] ? byId[id].href : '#'}#t=${k}"><div class="mk-h">${x.b ? '🔖 ' : ''}${x.q ? 'Q' + x.q + ' · ' : ''}${fmt(+k)}</div><div class="mk-x">${esc(x.x)}</div>${x.n ? `<div class="mk-n">📝 ${esc(x.n)}</div>` : ''}</a>`).join('') + '</div>';
        }).join('') : '<div class="empty">No bookmarks or highlights yet. On any topic page, tap a transcript sentence to bookmark, highlight or add a note.</div>');
      document.querySelectorAll('.mfilter button').forEach(b => b.onclick = () => { P.setPref('markFilter', b.dataset.f); render('marks'); });
    }
    if (id === 'tests') {
      const rows = Object.entries(P.state.topics).filter(([, r]) => r.tests && Object.keys(r.tests).length);
      $('#tests').innerHTML = rows.length ? `<p class="mut">Your latest self-score for each viva question. Red questions are worth another go.</p><div class="rows">` + rows.map(([id, r]) => {
        const v = Object.values(r.tests), pct = Math.round(v.reduce((a, x) => a + x.s, 0) / (2 * v.length) * 100);
        const miss = Object.entries(r.tests).filter(([, x]) => x.s === 0).map(([q]) => 'Q' + q);
        return `<div class="row">${tlink(id)}<span class="b ${pct < 50 ? 'd' : pct >= 80 ? 'l' : ''}">${pct}%</span><span class="b">${v.length}/${(byId[id] || {}).nq || '?'} answered</span>${miss.length ? `<span class="b d">missed ${miss.slice(0, 6).join(' ')}${miss.length > 6 ? '…' : ''}</span>` : ''}</div>`;
      }).sort().join('') + '</div>' : '<div class="empty">No self-tests yet. Open any topic and press 🎤 Viva self-test above the transcript.</div>';
    }
    if (id === 'conf') {
      $('#conf').innerHTML = '<p class="mut">Each square is a topic, coloured by your last confidence rating. Grey means not yet rated. Tap a square to open the topic.</p>' + C.segs.map(s => `<h3>${s.name}</h3><div class="heat">` + C.topics.filter(t => t.seg === s.id).map(t => { const r = P.peek(t.id); return `<a href="${t.href}" class="hc c${r.conf || 0}" title="${esc(t.title)}${r.conf ? ' · ' + r.conf + '/5' : ''}"></a>`; }).join('') + '</div>').join('') +
        '<div class="legend"><span class="hc c0"></span>not rated <span class="hc c1"></span>1 <span class="hc c2"></span>2 <span class="hc c3"></span>3 <span class="hc c4"></span>4 <span class="hc c5"></span>5</div>';
    }
  }

  /* cross-topic flashcards */
  let deck = [], i = 0;
  function cardsHub() {
    const all = []; for (const [id, list] of Object.entries(CARDS)) list.forEach((c, k) => all.push({ id, k, c, cid: id + '#' + k }));
    const due = all.filter(x => A.cards.isDue(x.cid));
    if (!all.length) { $('#cards').innerHTML = '<div class="empty">Flashcards arrive with each topic\'s revision notes.</div>'; return; }
    $('#cards').innerHTML = `<p class="mut">${all.length} cards from ${Object.keys(CARDS).length} topics · <b>${due.length} due</b> now.</p><div class="st-act"><button class="pill on" id="go-due" ${due.length ? '' : 'disabled'}>Review ${due.length} due cards</button><button class="pill" id="go-all">Shuffle all ${all.length}</button></div><div id="deck"></div>`;
    $('#go-due').onclick = () => { deck = shuffle(due); i = 0; paint(); };
    $('#go-all').onclick = () => { deck = shuffle(all); i = 0; paint(); };
  }
  const shuffle = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  function paint() {
    const box = $('#deck');
    if (i >= deck.length) { box.innerHTML = '<div class="fc-done"><div class="big">✓</div><b>Session complete</b></div>'; return; }
    const x = deck[i];
    box.innerHTML = `<div class="fc-top">${i + 1} / ${deck.length} · ${tlink(x.id)}</div><div class="fc"><div class="fc-f">${esc(x.c.f)}</div><div class="fc-b" hidden>${esc(x.c.b)}</div></div><div class="fc-act"><button class="pill on" id="fl">Show answer</button></div>`;
    const flip = () => { box.querySelector('.fc-b').hidden = false; box.querySelector('.fc').classList.add('flipped'); box.querySelector('.fc-act').innerHTML = '<button data-g="0" class="g0">Again</button><button data-g="1" class="g1">Hard</button><button data-g="2" class="g2">Good</button><button data-g="3" class="g3">Easy</button>'; box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { A.cards.grade(x.cid, +b.dataset.g); i++; paint(); }); };
    $('#fl').onclick = flip; box.querySelector('.fc').onclick = flip;
  }
  /* cross-topic MCQ practice */
  function mcqHub() {
    const M = window.ALLMCQS || {}, all = [];
    for (const [id, list] of Object.entries(M)) list.forEach((q, k) => { const t = byId[id]; if (t) all.push(Object.assign({ tid: id, n: k + 1, title: t.title, href: t.href, seg: t.seg }, q)); });
    const box = $('#mcq');
    if (!all.length) { box.innerHTML = '<div class="empty">MCQs arrive with each topic\'s revision notes.</div>'; return; }
    const res = q => { const x = (P.peek(q.tid).mcq || {})[q.n]; return x && !x.cleared ? x : null; };
    const done = all.filter(res), wrong = done.filter(q => res(q).s < res(q).m);
    const sc = done.reduce((a, q) => a + res(q).s, 0), mx = done.reduce((a, q) => a + res(q).m, 0);
    box.innerHTML = `<p class="mut">${all.length} MCQs from ${Object.keys(M).length} topics · ${done.length} answered${mx ? ` · overall <b>${Math.round(sc / mx * 100)}%</b>` : ''}.</p>
      <div class="st-act"><select id="mq-seg"><option value="">Primary + Final</option>${C.segs.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select>
      <select id="mq-n"><option>10</option><option>20</option><option>40</option></select>
      <button class="pill on" id="mq-new">Random unseen set</button><button class="pill" id="mq-wrong" ${wrong.length ? '' : 'disabled'}>Retry ${wrong.length} missed</button></div><div id="mq-set"></div>`;
    const start = list => {
      list.filter(res).forEach(q => { const r = P.topic(q.tid); r.mcq[q.n] = { s: 0, m: 0, p: [], at: Date.now(), cleared: 1 }; });
      A.mcqRender($('#mq-set'), list, res, (q, v) => { const r = P.topic(q.tid); r.mcq = r.mcq || {}; r.mcq[q.n] = v || { s: 0, m: 0, p: [], at: Date.now(), cleared: 1 }; P.save(); }, { showTopic: true });
    };
    $('#mq-new').onclick = () => { const sg = $('#mq-seg').value, n = +$('#mq-n').value; let pool = all.filter(q => (!sg || q.seg === sg)); const un = pool.filter(q => !res(q)); start(shuffle(un.length >= n ? un : pool).slice(0, n)); };
    $('#mq-wrong').onclick = () => start(shuffle(wrong).slice(0, 40));
  }
  document.addEventListener('podcast:synced', () => render(P.pref('studyTab', 'due')));
  const h = (location.hash || '').slice(1);
  tab(['due', 'cards', 'mcq', 'marks', 'tests', 'conf'].includes(h) ? h : P.pref('studyTab', 'due'));
})();
