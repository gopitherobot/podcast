/* Topic page: audio player synced to the Q&A transcript (left) + notes (right) + progress tracking.
   window.TOPIC = {id, seg, segName, slug, title, category, pdf, prev:{href,title}, next:{href,title}} */
(function () {
  const T = window.TOPIC, P = window.PStore;
  const $ = s => document.querySelector(s);
  const audio = $('#audio');
  const segs = Array.from(document.querySelectorAll('#qa .seg'));
  const starts = segs.map(s => parseFloat(s.dataset.t));
  const fmt = t => { t = Math.max(0, t || 0); const m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + String(s).padStart(2, '0'); };
  const rec = () => P.topic(T.id);

  /* ---------- stats chips ---------- */
  function paintStats() {
    const r = P.peek(T.id);
    $('#st-listens').textContent = r.listens || 0;
    $('#st-revs').textContent = (r.revisions || []).length;
    $('#st-time').textContent = P.fmtDur(r.secs);
    const last = Math.max(r.lastAt || 0, ...(r.revisions || [0]));
    $('#st-last').textContent = last ? P.fmtDate(last) : '—';
    const rb = $('#btn-rev');
    const n = (r.revisions || []).length;
    rb.textContent = n ? `✓ Revision ${n} done · mark another` : 'Mark revision done';
    rb.classList.toggle('on', n > 0);
  }

  /* ---------- mobile pane switch ---------- */
  document.querySelectorAll('.sw button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.sw button').forEach(x => x.classList.toggle('on', x === b));
    document.body.dataset.pane = b.dataset.pane; P.setPref('pane', b.dataset.pane);
  }));
  const pane = P.pref('pane', 'left');
  const pb = document.querySelector('.sw button[data-pane="' + pane + '"]'); if (pb) pb.click();

  /* ---------- transport ---------- */
  const playBtn = $('#btn-play');
  function setPlayIcon() { playBtn.textContent = audio.paused ? '▶' : '❚❚'; }
  function seekTo(t, play) { audio.currentTime = Math.max(0, t); if (play !== false) audio.play(); }
  function skip(d) { seekTo(Math.min(audio.duration || 1e9, audio.currentTime + d), !audio.paused); }
  playBtn.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  $('#btn-back').addEventListener('click', () => skip(-15));
  $('#btn-fwd').addEventListener('click', () => skip(15));
  audio.addEventListener('play', setPlayIcon); audio.addEventListener('pause', setPlayIcon);
  const bar = $('#bar'), barFill = $('#bar-fill'), tCur = $('#t-cur'), tDur = $('#t-dur');
  audio.addEventListener('loadedmetadata', () => { tDur.textContent = fmt(audio.duration); });
  bar.addEventListener('input', () => { if (audio.duration) audio.currentTime = bar.value / 1000 * audio.duration; });
  audio.addEventListener('error', () => { $('#caption').textContent = 'Audio could not be loaded. Check your connection and reload.'; });

  const speeds = [0.75, 1, 1.25, 1.5, 1.75, 2];
  const spBtn = $('#btn-speed');
  function setSpeed(r) { audio.playbackRate = r; audio.defaultPlaybackRate = r; spBtn.textContent = r + '×'; P.setPref('speed', r); }
  setSpeed(P.pref('speed', 1));
  spBtn.addEventListener('click', () => setSpeed(speeds[(speeds.indexOf(audio.playbackRate) + 1) % speeds.length] || 1));

  /* ---------- live sentence tracking ---------- */
  let active = null, userScrollUntil = 0;
  const followBtn = $('#btn-follow');
  let follow = P.pref('follow', true);
  function setFollow(on) { follow = on; followBtn.classList.toggle('on', on); P.setPref('follow', on); }
  setFollow(follow);
  followBtn.addEventListener('click', () => { setFollow(!follow); if (follow && active) active.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  const left = $('#qa-scroll');
  ['wheel', 'touchmove'].forEach(ev => left.addEventListener(ev, () => { userScrollUntil = Date.now() + 8000; }, { passive: true }));
  function findIdx(t) { let lo = 0, hi = starts.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (starts[m] <= t + 0.05) { r = m; lo = m + 1; } else hi = m - 1; } return r; }
  const qCards = Array.from(document.querySelectorAll('#qa .card'));
  function sync(force) {
    const t = audio.currentTime;
    tCur.textContent = fmt(t);
    if (audio.duration) { bar.value = Math.round(t / audio.duration * 1000); barFill.style.width = (t / audio.duration * 100) + '%'; }
    const i = findIdx(t); const el = i >= 0 ? segs[i] : null;
    if (el === active && !force) return;
    if (active) { active.classList.remove('now'); const c = active.closest('.card'); if (c) c.classList.remove('card-now'); }
    active = el; if (!el) return;
    el.classList.add('now');
    const c = el.closest('.card');
    if (c) { c.classList.add('card-now'); const qi = qCards.indexOf(c); $('#qpos').textContent = qi >= 0 ? `Q${qi + 1} of ${qCards.length}` : ''; }
    qCards.forEach(k => k.classList.toggle('heard', starts[segs.indexOf(k.querySelector('.seg'))] < t && k !== c));
    $('#caption').textContent = el.textContent;
    if (follow && Date.now() > userScrollUntil && !$('#search').value) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  audio.addEventListener('timeupdate', () => sync(false));
  audio.addEventListener('seeked', () => sync(true));
  segs.forEach(s => s.addEventListener('click', () => {
    const card = s.closest('.card');
    if (card && card.classList.contains('hidden-a') && s.closest('.ans')) return;
    seekTo(parseFloat(s.dataset.t));
  }));

  /* ---------- practice mode ---------- */
  const pracBtn = $('#btn-practice');
  function setPractice(on) { pracBtn.classList.toggle('on', on); P.setPref('practice', on); qCards.forEach(c => c.classList.toggle('hidden-a', on)); }
  setPractice(P.pref('practice', false));
  pracBtn.addEventListener('click', () => setPractice(!pracBtn.classList.contains('on')));
  document.querySelectorAll('#qa .ans').forEach(a => a.addEventListener('click', () => a.closest('.card').classList.remove('hidden-a')));

  /* ---------- progress: resume, time listened, listen count ---------- */
  const saved = P.peek(T.id).pos || 0;
  if (saved > 5) {
    const r = $('#resume'); r.hidden = false; r.querySelector('b').textContent = fmt(saved);
    r.querySelector('.go').addEventListener('click', () => { seekTo(saved); r.hidden = true; });
    r.querySelector('.x').addEventListener('click', () => { r.hidden = true; });
    audio.addEventListener('loadedmetadata', () => { if (audio.currentTime < 1) audio.currentTime = saved; sync(true); }, { once: true });
  }
  let lastT = null, countedThisRun = false, lastSave = 0, maxT = 0;
  audio.addEventListener('play', () => { lastT = audio.currentTime; const r = rec(); r.first = r.first || Date.now(); });
  audio.addEventListener('seeking', () => { lastT = null; });
  audio.addEventListener('timeupdate', () => {
    const t = audio.currentTime, r = rec();
    if (!audio.paused && lastT !== null) { const d = t - lastT; if (d > 0 && d < 3) { r.secs = (r.secs || 0) + d; r.since = (r.since || 0) + d; } }
    lastT = t; maxT = Math.max(maxT, t);
    if (!countedThisRun && audio.duration && t / audio.duration >= 0.9 && (r.since || 0) >= 0.6 * audio.duration) {
      countedThisRun = true; r.since = 0; r.listens = (r.listens || 0) + 1; r.lastAt = Date.now(); P.save(); paintStats();
      toast(`Listen #${r.listens} recorded for this topic`);
    }
    if (Date.now() - lastSave > 4000) {
      lastSave = Date.now(); r.pos = t; r.lastAt = Date.now();
      P.state.last = { id: T.id, title: T.title, seg: T.segName, href: location.pathname.split('/').slice(-2).join('/'), t, at: Date.now() };
      P.save(); paintStats();
    }
  });
  audio.addEventListener('pause', () => { const r = rec(); r.pos = audio.currentTime; P.save(); paintStats(); });
  audio.addEventListener('ended', () => {
    const r = rec(); r.pos = 0; P.save(); countedThisRun = false;
    if (P.pref('autonext', false) && T.next) { P.setPref('autostart', T.next.href); location.href = T.next.href; }
  });
  if (P.pref('autostart', '') && location.pathname.endsWith(P.pref('autostart', '').split('/').pop())) { P.setPref('autostart', ''); audio.play().catch(() => {}); }

  /* ---------- revisions ---------- */
  $('#btn-rev').addEventListener('click', () => {
    const r = rec(); r.revisions = r.revisions || []; r.revisions.push(Date.now()); P.save(); paintStats();
    toast(`Revision ${r.revisions.length} recorded`, () => { r.revisions.pop(); P.save(); paintStats(); });
  });

  /* ---------- autoplay next ---------- */
  const autoBtn = $('#btn-auto');
  function setAuto(on) { autoBtn.classList.toggle('on', on); P.setPref('autonext', on); }
  setAuto(P.pref('autonext', false));
  autoBtn.addEventListener('click', () => setAuto(!autoBtn.classList.contains('on')));

  /* ---------- notes: html <-> pdf page view ---------- */
  const viewBtn = $('#btn-pdfview');
  if (viewBtn) {
    function setView(pdf) {
      viewBtn.classList.toggle('on', pdf); P.setPref('pdfview', pdf);
      $('#notes-html').hidden = pdf; const f = $('#notes-pdf'); f.hidden = !pdf;
      if (pdf && !f.src) f.src = f.dataset.src;
    }
    setView(P.pref('pdfview', false) && window.innerWidth > 900);
    viewBtn.addEventListener('click', () => setView(!viewBtn.classList.contains('on')));
  }

  /* ---------- search ---------- */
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
    if (e.key === 'Enter' && hits.length) {
      hits[hi].classList.remove('hit-cur'); hi = (hi + (e.shiftKey ? hits.length - 1 : 1)) % hits.length;
      hits[hi].classList.add('hit-cur'); hits[hi].scrollIntoView({ block: 'center' }); $('#hits').textContent = (hi + 1) + '/' + hits.length;
    }
    if (e.key === 'Escape') { search.value = ''; runSearch(); search.blur(); }
  });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === ' ') { e.preventDefault(); audio.paused ? audio.play() : audio.pause(); }
    else if (e.key === 'ArrowLeft') skip(e.shiftKey ? -30 : -5);
    else if (e.key === 'ArrowRight') skip(e.shiftKey ? 30 : 5);
    else if (e.key === '/') { e.preventDefault(); search.focus(); }
    else if (e.key === ']') setSpeed(speeds[Math.min(speeds.indexOf(audio.playbackRate) + 1, speeds.length - 1)]);
    else if (e.key === '[') setSpeed(speeds[Math.max(speeds.indexOf(audio.playbackRate) - 1, 0)]);
    else if (e.key === 'n' && T.next) location.href = T.next.href;
    else if (e.key === 'p' && T.prev) location.href = T.prev.href;
  });

  /* ---------- lock screen ---------- */
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: T.title, artist: T.segName + ' · ' + T.category, album: 'Podcast' });
      const ms = navigator.mediaSession;
      ms.setActionHandler('play', () => audio.play());
      ms.setActionHandler('pause', () => audio.pause());
      ms.setActionHandler('seekbackward', () => skip(-15));
      ms.setActionHandler('seekforward', () => skip(15));
      ms.setActionHandler('seekto', d => { audio.currentTime = d.seekTime; });
      if (T.prev) ms.setActionHandler('previoustrack', () => { location.href = T.prev.href; });
      if (T.next) ms.setActionHandler('nexttrack', () => { P.setPref('autostart', T.next.href); location.href = T.next.href; });
    } catch (e) {}
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg, undo) {
    const el = $('#toast'); el.innerHTML = ''; el.append(msg);
    if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { undo(); el.hidden = true; }; el.append(b); }
    el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 5000);
  }

  setPlayIcon(); paintStats();
})();
