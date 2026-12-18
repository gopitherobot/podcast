/* Topic page: player synced to the Q&A transcript (left) + notes / flashcards / marks (right),
   progress, spaced repetition, confidence, bookmarks & highlights, viva self-test.
   window.TOPIC = {id, seg, segName, slug, title, category, prev:{href,title}, next:{href,title}}; window.CARDS = [{f,b}] */
(function () {
  const T = window.TOPIC, P = window.PStore, A = window.PApp;
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const audio = $('#audio');
  const segs = $$('#qa .seg');
  const starts = segs.map(s => parseFloat(s.dataset.t));
  const qCards = $$('#qa .card');
  const fmt = t => { t = Math.max(0, t || 0); const m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + String(s).padStart(2, '0'); };
  const rec = () => P.topic(T.id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let stopAt = null, onStop = null;        // pause playback at a time (self-test)

  /* ================= header stats ================= */
  function paintStats() {
    const r = P.peek(T.id);
    $('#st-listens').textContent = r.listens || 0;
    $('#st-revs').textContent = (r.revisions || []).length;
    $('#st-time').textContent = P.fmtDur(r.secs);
    $('#st-conf').textContent = r.conf ? '★'.repeat(r.conf) + '☆'.repeat(5 - r.conf) : '—';
    const due = A.srs.label(r), dc = $('#st-due');
    dc.textContent = due || 'not scheduled'; dc.parentElement.classList.toggle('warn', /overdue|today/.test(due));
    const n = (r.revisions || []).length;
    $('#btn-rev').textContent = n ? `✓ Revised ${n}× · log revision` : 'Log revision';
    $('#btn-rev').classList.toggle('on', n > 0);
    A.paintMini();
  }

  /* ================= mobile pane switch + right tabs ================= */
  $$('.sw button').forEach(b => b.addEventListener('click', () => {
    $$('.sw button').forEach(x => x.classList.toggle('on', x === b));
    document.body.dataset.pane = b.dataset.pane; P.setPref('pane', b.dataset.pane);
  }));
  const pb = document.querySelector('.sw button[data-pane="' + P.pref('pane', 'left') + '"]'); if (pb) pb.click();
  function tab(p) {
    $$('.rtab').forEach(x => x.classList.toggle('on', x.dataset.p === p));
    $$('.rpane').forEach(x => x.hidden = x.id !== p);
    P.setPref('rtab', p);
    if (p === 'r-cards') cardsStart(); if (p === 'r-marks') paintMarks(); if (p === 'r-mcq') mcqStart();
  }
  $$('.rtab').forEach(b => b.addEventListener('click', () => tab(b.dataset.p)));

  /* ================= transport ================= */
  const playBtn = $('#btn-play');
  const setPlayIcon = () => { playBtn.textContent = audio.paused ? '▶' : '❚❚'; };
  function seekTo(t, play) { audio.currentTime = Math.max(0, t); if (play !== false) audio.play(); }
  function skip(d) { seekTo(Math.min(audio.duration || 1e9, audio.currentTime + d), !audio.paused); }
  playBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  $('#btn-back').addEventListener('click', () => skip(-15));
  $('#btn-fwd').addEventListener('click', () => skip(15));
  audio.addEventListener('play', setPlayIcon); audio.addEventListener('pause', setPlayIcon);
  const bar = $('#bar'), barFill = $('#bar-fill'), tCur = $('#t-cur'), tDur = $('#t-dur');
  audio.addEventListener('loadedmetadata', () => { tDur.textContent = fmt(audio.duration); paintTicks(); });
  bar.addEventListener('input', () => { if (audio.duration) audio.currentTime = bar.value / 1000 * audio.duration; });
  audio.addEventListener('error', () => { $('#caption').textContent = 'Audio could not be loaded. Check your connection and reload.'; });
  function paintTicks() {      // question markers on the timeline
    const box = $('#ticks'); if (!box || !audio.duration) return;
    box.innerHTML = qCards.map((c, i) => `<i style="left:${parseFloat(c.querySelector('.seg').dataset.t) / audio.duration * 100}%" title="Q${i + 1}"></i>`).join('');
  }
  const speeds = [0.75, 1, 1.25, 1.5, 1.75, 2];
  const spBtn = $('#btn-speed');
  function setSpeed(r) { audio.playbackRate = r; audio.defaultPlaybackRate = r; spBtn.textContent = r + '×'; P.setPref('speed', r); }
  setSpeed(P.pref('speed', 1));
  spBtn.addEventListener('click', () => setSpeed(speeds[(speeds.indexOf(audio.playbackRate) + 1) % speeds.length] || 1));

  /* question jump menu */
  const qsel = $('#qjump');
  qsel.innerHTML = '<option value="">Jump to question…</option>' + qCards.map((c, i) => `<option value="${i}">Q${i + 1}. ${esc(c.querySelector('.que div').textContent.trim().slice(0, 70))}</option>`).join('');
  qsel.addEventListener('change', () => { if (qsel.value === '') return; const c = qCards[+qsel.value]; c.scrollIntoView({ block: 'start', behavior: 'smooth' }); seekTo(parseFloat(c.querySelector('.seg').dataset.t), !audio.paused); qsel.value = ''; });

  /* ================= live sentence tracking ================= */
  let active = null, userScrollUntil = 0, follow = P.pref('follow', true);
  const followBtn = $('#btn-follow');
  function setFollow(on) { follow = on; followBtn.classList.toggle('on', on); P.setPref('follow', on); }
  setFollow(follow);
  followBtn.addEventListener('click', () => { setFollow(!follow); if (follow && active) active.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  const left = $('#qa-scroll');
  ['wheel', 'touchmove'].forEach(ev => left.addEventListener(ev, () => { userScrollUntil = Date.now() + 8000; }, { passive: true }));
  function findIdx(t) { let lo = 0, hi = starts.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (starts[m] <= t + 0.05) { r = m; lo = m + 1; } else hi = m - 1; } return r; }
  function sync(force) {
    const t = audio.currentTime;
    if (stopAt !== null && t >= stopAt) { audio.pause(); const cb = onStop; stopAt = null; onStop = null; if (cb) cb(); }
    tCur.textContent = fmt(t);
    if (audio.duration) { bar.value = Math.round(t / audio.duration * 1000); barFill.style.width = (t / audio.duration * 100) + '%'; }
    const i = findIdx(t), el = i >= 0 ? segs[i] : null;
    if (el === active && !force) return;
    if (active) { active.classList.remove('now'); const c = active.closest('.card'); if (c) c.classList.remove('card-now'); }
    active = el; if (!el) return;
    el.classList.add('now');
    const c = el.closest('.card');
    if (c) { c.classList.add('card-now'); const qi = qCards.indexOf(c); $('#qpos').textContent = qi >= 0 ? `Q${qi + 1}/${qCards.length}` : ''; }
    $('#caption').textContent = el.textContent;
    if (follow && Date.now() > userScrollUntil && !$('#search').value && !document.body.classList.contains('selftest')) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  audio.addEventListener('timeupdate', () => sync(false));
  audio.addEventListener('seeked', () => sync(true));

  /* ================= practice mode ================= */
  const pracBtn = $('#btn-practice');
  function setPractice(on) { pracBtn.classList.toggle('on', on); P.setPref('practice', on); qCards.forEach(c => c.classList.toggle('hidden-a', on)); }
  setPractice(P.pref('practice', false));
  pracBtn.addEventListener('click', () => setPractice(!pracBtn.classList.contains('on')));

  /* ================= bookmarks & highlights ================= */
  const marksOf = () => { const m = P.state.marks || (P.state.marks = {}); return m[T.id] || (m[T.id] = {}); };
  function paintSegMarks() {
    const m = (P.state.marks || {})[T.id] || {};
    segs.forEach(s => {
      const x = m[s.dataset.t];
      s.classList.remove('hl-y', 'hl-g', 'hl-b', 'hl-p', 'bm', 'has-note'); s.removeAttribute('title');
      if (x) { if (x.h) s.classList.add('hl-' + x.h); if (x.b) s.classList.add('bm'); if (x.n) { s.classList.add('has-note'); s.title = x.n; } }
    });
    $('#mk-count').textContent = Object.keys(m).length || '';
  }
  const tb = $('#marktb'); let tbSeg = null;
  function showTB(s) {
    tbSeg = s; const x = marksOf()[s.dataset.t] || {};
    tb.querySelector('[data-a=b]').classList.toggle('on', !!x.b);
    const r = s.getBoundingClientRect(), lr = left.getBoundingClientRect();
    tb.style.top = Math.max(r.top - lr.top + left.scrollTop - 46, left.scrollTop + 4) + 'px';
    tb.style.left = Math.max(6, Math.min(r.left - lr.left, lr.width - 300)) + 'px';
    tb.hidden = false;
  }
  function setMark(patch) {
    const k = tbSeg.dataset.t, m = marksOf(), x = Object.assign(m[k] || {}, patch);
    x.x = tbSeg.textContent.trim().slice(0, 240); x.at = Date.now();
    const q = tbSeg.closest('.card'); x.q = q ? qCards.indexOf(q) + 1 : 0;
    if (!x.h && !x.b && !x.n) delete m[k]; else m[k] = x;
    P.save(); paintSegMarks(); paintMarks();
  }
  tb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !tbSeg) return; e.stopPropagation();
    const a = b.dataset.a, cur = marksOf()[tbSeg.dataset.t] || {};
    if (a === 'b') setMark({ b: cur.b ? 0 : 1 });
    else if (a === 'n') { const n = prompt('Note for this line:', cur.n || ''); if (n !== null) setMark({ n: n.trim() }); }
    else if (a === 'x') setMark({ h: '', b: 0, n: '' });
    else setMark({ h: cur.h === a ? '' : a });
    tb.hidden = true;
  });
  document.addEventListener('click', e => { if (!e.target.closest('#marktb') && !e.target.closest('.seg')) tb.hidden = true; });
  left.addEventListener('scroll', () => { if (!tb.hidden && Date.now() - (tb._shown || 0) > 400) tb.hidden = true; }, { passive: true });
  segs.forEach(s => s.addEventListener('click', () => {
    const card = s.closest('.card');
    if (card && card.classList.contains('hidden-a') && s.closest('.ans')) { card.classList.remove('hidden-a'); return; }
    if (document.body.classList.contains('selftest')) return;
    seekTo(parseFloat(s.dataset.t));
    showTB(s); tb._shown = Date.now();
  }));
  function paintMarks() {
    const box = $('#marks-list'); if (!box) return;
    const m = (P.state.marks || {})[T.id] || {};
    const ks = Object.keys(m).sort((a, b) => a - b);
    box.innerHTML = ks.length ? ks.map(k => { const x = m[k]; return `<div class="mk ${x.h ? 'hl-' + x.h : ''}" data-t="${k}"><div class="mk-h">${x.b ? '🔖 ' : ''}${x.q ? 'Q' + x.q + ' · ' : ''}${fmt(+k)}</div><div class="mk-x">${esc(x.x)}</div>${x.n ? `<div class="mk-n">📝 ${esc(x.n)}</div>` : ''}</div>`; }).join('')
      : '<div class="pending">No bookmarks or highlights yet.<br>Tap any sentence in the transcript, then choose 🔖 bookmark, a highlight colour or 📝 note. Press <b>b</b> to bookmark the line being spoken.</div>';
    box.querySelectorAll('.mk').forEach(d => d.onclick = () => { const t = +d.dataset.t, s = segs[starts.indexOf(t)]; if (window.innerWidth <= 900) $('.sw button[data-pane=left]').click(); if (s) s.scrollIntoView({ block: 'center' }); seekTo(t, false); });
  }

  /* ================= progress: resume, time, listens ================= */
  const saved = P.peek(T.id).pos || 0;
  if (saved > 5) {
    const r = $('#resume'); r.hidden = false; r.querySelector('b').textContent = fmt(saved);
    r.querySelector('.go').addEventListener('click', () => { seekTo(saved); r.hidden = true; });
    r.querySelector('.x').addEventListener('click', () => { r.hidden = true; });
    audio.addEventListener('loadedmetadata', () => { if (audio.currentTime < 1) audio.currentTime = saved; sync(true); }, { once: true });
  }
  const inTest = () => document.body.classList.contains('selftest');
  let lastT = null, counted = false, lastSave = 0;
  audio.addEventListener('play', () => { lastT = audio.currentTime; const r = rec(); r.first = r.first || Date.now(); });
  audio.addEventListener('seeking', () => { lastT = null; });
  audio.addEventListener('timeupdate', () => {
    const t = audio.currentTime, r = rec();
    if (!audio.paused && lastT !== null) { const d = t - lastT; if (d > 0 && d < 3) { r.secs = (r.secs || 0) + d; r.since = (r.since || 0) + d; } }
    lastT = t;
    if (!counted && audio.duration && t / audio.duration >= 0.9 && (r.since || 0) >= 0.6 * audio.duration) {
      counted = true; r.since = 0; r.listens = (r.listens || 0) + 1; r.lastAt = Date.now();
      if (!r.due) A.srs.schedule(T.id);
      P.save(); paintStats(); A.toast(`Listen #${r.listens} recorded · ${A.srs.label(r)}`);
    }
    if (Date.now() - lastSave > 5000) {
      lastSave = Date.now(); if (!inTest()) r.pos = t; r.lastAt = Date.now();
      P.state.last = { id: T.id, title: T.title, seg: T.segName, href: T.seg + '/' + T.slug + '.html', t, at: Date.now() };
      P.save(); paintStats();
    }
  });
  audio.addEventListener('pause', () => { const r = rec(); if (!inTest()) r.pos = audio.currentTime; P.save(); paintStats(); });
  audio.addEventListener('ended', () => {
    const r = rec(); r.pos = 0; P.save(); counted = false;
    if (P.pref('autonext', false) && T.next && !inTest()) { P.setPref('autostart', T.next.href); location.href = T.next.href; }
  });
  if (P.pref('autostart', '') && location.pathname.endsWith(P.pref('autostart', '').split('/').pop())) { P.setPref('autostart', ''); audio.play().catch(() => {}); }

  /* ================= revision log + confidence ================= */
  const rp = $('#revpop');
  $('#btn-rev').addEventListener('click', e => { e.stopPropagation(); rp.hidden = !rp.hidden; });
  document.addEventListener('click', e => { if (!e.target.closest('#revpop')) rp.hidden = true; });
  rp.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => {
    const c = +b.dataset.c, r = rec(), before = JSON.stringify(r);
    r.revisions = r.revisions || []; r.revisions.push(Date.now());
    r.conf = c; (r.confHist = r.confHist || []).push([Date.now(), c]);
    A.srs.schedule(T.id, c); P.save(); paintStats(); rp.hidden = true;
    A.toast(`Revision ${r.revisions.length} logged · confidence ${c}/5 · ${A.srs.label(r)}`, () => { P.state.topics[T.id] = JSON.parse(before); P.save(); paintStats(); });
  }));

  /* ================= autoplay next ================= */
  const autoBtn = $('#btn-auto');
  const setAuto = on => { autoBtn.classList.toggle('on', on); P.setPref('autonext', on); };
  setAuto(P.pref('autonext', false));
  autoBtn.addEventListener('click', () => setAuto(!autoBtn.classList.contains('on')));

  /* ================= notes: html <-> pdf ================= */
  const viewBtn = $('#btn-pdfview');
  if (viewBtn) {
    const setView = pdf => { viewBtn.classList.toggle('on', pdf); P.setPref('pdfview', pdf); $('#notes-html').hidden = pdf; const f = $('#notes-pdf'); f.hidden = !pdf; if (pdf && !f.src) f.src = f.dataset.src; };
    setView(P.pref('pdfview', false) && window.innerWidth > 900);
    viewBtn.addEventListener('click', () => setView(!viewBtn.classList.contains('on')));
  }

  /* ================= flashcards ================= */
  const CARDS = window.CARDS || [];
  let deck = [], ci = 0, deckAll = false;
  const cid = i => T.id + '#' + i;
  const dueCount = () => CARDS.filter((c, i) => A.cards.isDue(cid(i))).length;
  function cardsStart(all) {
    const box = $('#cards'); if (!box) return;
    if (!CARDS.length) { box.innerHTML = '<div class="pending">Flashcards for this topic come with its revision notes.<br>Until then, try the 🎤 Viva self-test on the left: it works for every topic.</div>'; return; }
    deckAll = !!all; deck = CARDS.map((c, i) => i).filter(i => all || A.cards.isDue(cid(i))); ci = 0; paintCard();
  }
  function paintCard() {
    const box = $('#cards'), dn = dueCount();
    $('#cd-count').textContent = dn || '';
    if (ci >= deck.length) {
      box.innerHTML = `<div class="fc-done"><div class="big">✓</div><b>${deck.length ? 'Deck finished' : 'Nothing due right now'}</b><p>${dn} of ${CARDS.length} cards due. Cards you know come back after 1, 3, 7 and 30 days. Cards you miss come back in 10 minutes.</p><button class="pill on" id="fc-all">Study all ${CARDS.length} cards</button></div>`;
      box.querySelector('#fc-all').onclick = () => cardsStart(true); return;
    }
    const i = deck[ci], c = CARDS[i], r = (P.state.cards || {})[cid(i)];
    box.innerHTML = `<div class="fc-top">Card ${ci + 1} of ${deck.length}${r ? ` · box ${r.box + 1}/5` : ' · new'}</div>
      <div class="fc"><div class="fc-f">${esc(c.f)}</div><div class="fc-b" hidden>${esc(c.b)}</div></div>
      <div class="fc-act"><button class="pill on" id="fc-flip">Show answer</button></div>`;
    const flip = () => {
      box.querySelector('.fc-b').hidden = false; box.querySelector('.fc').classList.add('flipped');
      box.querySelector('.fc-act').innerHTML = '<button data-g="0" class="g0">Again</button><button data-g="1" class="g1">Hard</button><button data-g="2" class="g2">Good</button><button data-g="3" class="g3">Easy</button>';
      box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { A.cards.grade(cid(i), +b.dataset.g); ci++; paintCard(); });
    };
    box.querySelector('#fc-flip').onclick = flip; box.querySelector('.fc').onclick = flip;
  }
  if ($('#cd-count')) $('#cd-count').textContent = dueCount() || '';

  /* ================= viva self-test ================= */
  const ST = { i: 0, timer: null, wait: P.pref('stWait', 45) };
  const stp = $('#stpanel');
  function qRange(i) {
    const c = qCards[i], q = c.querySelectorAll('.que .seg'), a = c.querySelectorAll('.ans .seg');
    const lastQ = starts.indexOf(parseFloat(q[q.length - 1].dataset.t));
    const qe = a.length ? parseFloat(a[0].dataset.t) : (starts[lastQ + 1] || audio.duration);
    const ae = i + 1 < qCards.length ? parseFloat(qCards[i + 1].querySelector('.seg').dataset.t) : (audio.duration || 1e9);
    return { qs: parseFloat(q[0].dataset.t), qe, as: qe, ae };
  }
  function stEnter() {
    document.body.classList.add('selftest'); $('#btn-selftest').classList.add('on');
    if (window.innerWidth <= 900) $('.sw button[data-pane=left]').click();
    const res = rec().tests || {}; const first = qCards.findIndex((c, i) => !res[i + 1]);
    ST.i = first >= 0 ? first : 0; stStep('intro');
  }
  function stExit() { clearInterval(ST.timer); stopAt = null; onStop = null; audio.pause(); document.body.classList.remove('selftest'); $('#btn-selftest').classList.remove('on'); qCards.forEach(c => c.classList.remove('st-cur', 'st-show')); stp.hidden = true; paintTestDots(); }
  function stStep(phase) {
    clearInterval(ST.timer); stp.hidden = false;
    const n = qCards.length, i = ST.i, c = qCards[i];
    qCards.forEach((k, j) => { k.classList.toggle('st-cur', j === i); k.classList.toggle('st-show', phase === 'reveal' && j === i); });
    const head = `<div class="st-h"><b>🎤 Viva self-test</b>&nbsp;· Q${i + 1} of ${n}<span class="sp"></span><label>Think time <select id="st-wait">${[20, 30, 45, 60, 90, 120].map(s => `<option value="${s}" ${s === ST.wait ? 'selected' : ''}>${s} s</option>`).join('')}</select></label><button class="pill" id="st-exit">Exit</button></div>`;
    const done = () => { $('#st-exit').onclick = stExit; $('#st-wait').onchange = e => { ST.wait = +e.target.value; P.setPref('stWait', ST.wait); }; };
    if (phase === 'intro') {
      stp.innerHTML = head + `<p>The examiner's question plays, and the answer stays hidden. Answer out loud, as you would in the viva. Then reveal the model answer and score yourself honestly. Missed questions are marked red on the Q numbers.</p><div class="st-act"><button class="pill on" id="st-go">Start at Q${i + 1}</button>${i ? '<button class="pill" id="st-q1">Start at Q1</button>' : ''}</div>`;
      done(); $('#st-go').onclick = () => stStep('ask'); if (i) $('#st-q1').onclick = () => { ST.i = 0; stStep('ask'); }; return;
    }
    if (phase === 'ask') {
      c.scrollIntoView({ block: 'start', behavior: 'smooth' });
      stp.innerHTML = head + `<p class="st-big">🔊 Listen to the examiner…</p><div class="st-act"><button class="pill" id="st-skipq">I've read it, start the timer</button></div>`;
      done();
      const r = qRange(i); stopAt = r.qe; onStop = () => stStep('think'); seekTo(r.qs);
      $('#st-skipq').onclick = () => { stopAt = null; onStop = null; audio.pause(); stStep('think'); }; return;
    }
    if (phase === 'think') {
      let lft = ST.wait;
      stp.innerHTML = head + `<p class="st-big">🗣 Answer out loud · <span id="st-t">${lft}</span> s</p><div class="st-bar"><i></i></div><div class="st-act"><button class="pill" id="st-rep">Repeat question</button><button class="pill on" id="st-rev">Reveal answer</button></div>`;
      done();
      const barI = stp.querySelector('.st-bar i');
      ST.timer = setInterval(() => { lft--; const tt = $('#st-t'); if (tt) tt.textContent = lft; barI.style.width = ((ST.wait - lft) / ST.wait * 100) + '%'; if (lft <= 0) stStep('reveal'); }, 1000);
      $('#st-rev').onclick = () => stStep('reveal'); $('#st-rep').onclick = () => stStep('ask'); return;
    }
    if (phase === 'reveal') {
      c.scrollIntoView({ block: 'start', behavior: 'smooth' });
      stp.innerHTML = head + `<p>Compare with the model answer below. How did you do?</p><div class="st-act"><button class="pill" id="st-play">▶ Play model answer</button><span class="sp"></span><button data-s="0" class="g0">Missed it</button><button data-s="1" class="g1">Partly</button><button data-s="2" class="g3">Nailed it</button></div>`;
      done();
      $('#st-play').onclick = () => { const r = qRange(i); stopAt = r.ae; onStop = null; seekTo(r.as); };
      stp.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
        stopAt = null; onStop = null; audio.pause();
        const r = rec(); r.tests = r.tests || {}; r.tests[i + 1] = { s: +b.dataset.s, at: Date.now() }; P.save(); paintTestDots();
        if (i + 1 < n) { ST.i++; stStep('ask'); } else stStep('done');
      }); return;
    }
    if (phase === 'done') {
      const t = rec().tests || {}, vals = Object.values(t).map(x => x.s), pct = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / (2 * vals.length) * 100) : 0;
      const weak = Object.entries(t).filter(([, x]) => x.s === 0).map(([k]) => 'Q' + k);
      const r = rec(); (r.testHist = r.testHist || []).push([Date.now(), pct]); P.save();
      stp.innerHTML = head + `<p class="st-big">Score ${pct}%</p><p>${weak.length ? 'Go back over: ' + weak.join(', ') : 'No questions missed. Excellent.'}</p><div class="st-act"><button class="pill" id="st-again">Retake from Q1</button><button class="pill on" id="st-log">Log as a revision</button></div>`;
      done();
      $('#st-again').onclick = () => { ST.i = 0; stStep('ask'); };
      $('#st-log').onclick = e => { e.stopPropagation(); stExit(); rp.hidden = false; };
    }
  }
  $('#btn-selftest').addEventListener('click', () => inTest() ? stExit() : stEnter());
  function paintTestDots() {
    const t = (P.peek(T.id).tests) || {};
    qCards.forEach((c, i) => { const x = t[i + 1], q = c.querySelector('.qn'); q.classList.remove('s0', 's1', 's2'); if (x) q.classList.add('s' + x.s); });
  }

  /* ================= search ================= */
  const search = $('#search'); let hits = [], hi = 0;
  function runSearch() {
    const q = search.value.trim().toLowerCase();
    segs.forEach(s => s.classList.remove('hit', 'hit-cur')); hits = []; hi = 0; $('#hits').textContent = '';
    if (!q) return;
    hits = segs.filter(s => s.textContent.toLowerCase().includes(q));
    hits.forEach(s => { s.classList.add('hit'); const c = s.closest('.card'); if (c) c.classList.remove('hidden-a'); });
    $('#hits').textContent = hits.length ? '1/' + hits.length : '0';
    if (hits.length) { hits[0].classList.add('hit-cur'); hits[0].scrollIntoView({ block: 'center' }); }
  }
  search.addEventListener('input', runSearch);
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter' && hits.length) { hits[hi].classList.remove('hit-cur'); hi = (hi + (e.shiftKey ? hits.length - 1 : 1)) % hits.length; hits[hi].classList.add('hit-cur'); hits[hi].scrollIntoView({ block: 'center' }); $('#hits').textContent = (hi + 1) + '/' + hits.length; }
    if (e.key === 'Escape') { search.value = ''; runSearch(); search.blur(); }
  });

  /* ================= keyboard ================= */
  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.body.classList.contains('dr-open') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ') { e.preventDefault(); audio.paused ? audio.play() : audio.pause(); }
    else if (e.key === 'ArrowLeft') skip(e.shiftKey ? -30 : -5);
    else if (e.key === 'ArrowRight') skip(e.shiftKey ? 30 : 5);
    else if (e.key === '/') { e.preventDefault(); search.focus(); }
    else if (e.key === ']') setSpeed(speeds[Math.min(speeds.indexOf(audio.playbackRate) + 1, speeds.length - 1)]);
    else if (e.key === '[') setSpeed(speeds[Math.max(speeds.indexOf(audio.playbackRate) - 1, 0)]);
    else if (e.key === 'n' && T.next) location.href = T.next.href;
    else if (e.key === 'p' && T.prev) location.href = T.prev.href;
    else if (e.key === 'b' && active) { tbSeg = active; setMark({ b: (marksOf()[active.dataset.t] || {}).b ? 0 : 1 }); A.toast('Bookmark toggled on the current line'); }
  });

  /* ================= lock screen ================= */
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: T.title, artist: T.segName + ' · ' + T.category, album: 'Podcast' });
      const ms = navigator.mediaSession;
      ms.setActionHandler('play', () => audio.play()); ms.setActionHandler('pause', () => audio.pause());
      ms.setActionHandler('seekbackward', () => skip(-15)); ms.setActionHandler('seekforward', () => skip(15));
      ms.setActionHandler('seekto', d => { audio.currentTime = d.seekTime; });
      if (T.prev) ms.setActionHandler('previoustrack', () => { location.href = T.prev.href; });
      if (T.next) ms.setActionHandler('nexttrack', () => { P.setPref('autostart', T.next.href); location.href = T.next.href; });
    } catch (e) {}
  }

  function repaint() { paintStats(); paintSegMarks(); paintMarks(); paintTestDots(); }
  document.addEventListener('podcast:synced', repaint);
  /* deep link from the study hub: #t=<seconds> */
  const hm = location.hash.match(/^#t=([\d.]+)/);
  if (hm) {
    const t = parseFloat(hm[1]), s = segs[starts.indexOf(t)];
    if (s) { setTimeout(() => { s.scrollIntoView({ block: 'center' }); s.classList.add('flash'); }, 200); }
    audio.addEventListener('loadedmetadata', () => { audio.currentTime = t; sync(true); }, { once: true });
    $('#resume').hidden = true;
  }
  /* ================= MCQs ================= */
  const MCQS = (window.MCQS || []).map((q, i) => Object.assign({ n: i + 1 }, q));
  let mq = null;
  function mcqCount() { const r = P.peek(T.id).mcq || {}, k = Object.values(r).filter(x => !x.cleared).length; $('#mq-count').textContent = MCQS.length ? (k ? k + '/' + MCQS.length : MCQS.length) : ''; }
  function mcqStart() {
    if (mq) { mq.repaint(); return; }
    mq = A.mcqRender($('#mcq'), MCQS, q => { const x = (P.peek(T.id).mcq || {})[q.n]; return x && !x.cleared ? x : null; }, /* cleared = tombstone so a reset syncs */
      (q, res) => { const r = rec(); r.mcq = r.mcq || {}; if (res) r.mcq[q.n] = res; else r.mcq[q.n] = { s: 0, m: 0, p: [], at: Date.now(), cleared: 1 }; P.save(); mcqCount(); });
  }
  mcqCount();
  tab(P.pref('rtab', 'r-notes'));
  setPlayIcon(); repaint();
})();
