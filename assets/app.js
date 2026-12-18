/* Shared on every page: spaced repetition helpers, exam countdown, topic drawer, toast. Needs CATALOG, PStore. */
window.PApp = (function () {
  const P = window.PStore, C = window.CATALOG, R = window.ROOT || '';
  const DAY = 864e5;
  const INTERVALS = [1, 3, 7, 30, 60];          // days between reviews of a topic
  const startOfDay = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

  /* ---------- spaced repetition (topics) ---------- */
  const srs = {
    /* called after a listen or a revision. conf 1..5 (optional) */
    schedule(id, conf) {
      const r = P.topic(id);
      let st = r.stage == null ? -1 : r.stage;
      if (conf != null && conf <= 2) st = 0;          // shaky: back to tomorrow
      else if (conf === 3) st = Math.max(st, 0);       // so-so: repeat the same interval
      else st = st + 1;                                // confident (or first listen): next interval
      st = Math.max(0, Math.min(st, INTERVALS.length - 1));
      r.stage = st; r.due = startOfDay(Date.now()) + INTERVALS[st] * DAY;
      return r.due;
    },
    dueList(now) {
      now = startOfDay(now || Date.now()) + DAY - 1;
      return Object.entries(P.state.topics).filter(([, r]) => r.due && r.due <= now).map(([id, r]) => ({ id, r, overdue: Math.floor((startOfDay(Date.now()) - r.due) / DAY) })).sort((a, b) => a.r.due - b.r.due);
    },
    label(r) {
      if (!r || !r.due) return '';
      const d = Math.round((startOfDay(r.due) - startOfDay(Date.now())) / DAY);
      return d < 0 ? `review overdue ${-d}d` : d === 0 ? 'review due today' : d === 1 ? 'review tomorrow' : `review in ${d}d`;
    },
    INTERVALS,
  };

  /* ---------- flashcards (Leitner boxes) ---------- */
  const BOX = [0, 1, 3, 7, 30];
  const cards = {
    rec(cid) { const c = P.state.cards || (P.state.cards = {}); return c[cid] || (c[cid] = { box: 0, due: 0, seen: 0 }); },
    grade(cid, g) {        // g: 0 again, 1 hard, 2 good, 3 easy
      const c = cards.rec(cid); c.seen++; c.last = Date.now();
      c.box = g === 0 ? 0 : g === 1 ? Math.max(1, c.box) : Math.min(BOX.length - 1, c.box + (g === 3 ? 2 : 1));
      c.due = g === 0 ? Date.now() + 10 * 60e3 : startOfDay(Date.now()) + BOX[c.box] * DAY;
      P.save();
    },
    isDue(cid) { const c = (P.state.cards || {})[cid]; return !c || !c.due || c.due <= Date.now(); },
  };

  /* ---------- exam countdown ---------- */
  function exam() {
    const date = P.pref('examDate', ''); if (!date) return null;
    const days = Math.ceil((new Date(date + 'T09:00:00').getTime() - Date.now()) / DAY);
    const all = C.topics.length;
    const heard = C.topics.filter(t => (P.peek(t.id).listens || 0) > 0).length;
    const revised = C.topics.filter(t => (P.peek(t.id).revisions || []).length > 0).length;
    const left = all - heard, revLeft = all - revised;
    const today0 = startOfDay(Date.now());
    const doneToday = C.topics.filter(t => { const r = P.peek(t.id); return (r.lastAt || 0) >= today0 && r.listens; }).length;
    return { date, days, all, heard, revised, perDay: days > 0 ? Math.ceil(left / days) : left, revPerDay: days > 0 ? Math.ceil(revLeft / days) : revLeft, doneToday, name: P.pref('examName', 'Exam') };
  }

  /* ---------- top bar bits ---------- */
  function paintMini() {
    const el = document.getElementById('cd-mini'); if (!el) return;
    const e = exam(); const due = srs.dueList().length;
    el.innerHTML = (e ? `<a href="${R}index.html#plan" title="${e.name} on ${e.date}">⏳ ${e.days > 0 ? e.days + ' days' : 'Exam day'}</a>` : '') +
      (due ? `<a href="${R}study.html" class="due-dot" title="Topics due for review">🔁 ${due} due</a>` : '');
  }

  /* ---------- topic drawer (inter-topic navigation) ---------- */
  function drawer() {
    const btn = document.getElementById('btn-drawer'); if (!btn) return;
    let d;
    btn.addEventListener('click', () => {
      if (!d) {
        d = document.createElement('aside'); d.id = 'drawer';
        const cur = (window.TOPIC || {}).id;
        const segs = C.segs.map(s => {
          const cats = [];
          C.topics.filter(t => t.seg === s.id).forEach(t => { let c = cats.find(x => x.n === t.cat); if (!c) cats.push(c = { n: t.cat, items: [] }); c.items.push(t); });
          return `<div class="dr-seg" data-seg="${s.id}"><div class="dr-sh" style="--c:${s.accent}">${s.name}</div>` + cats.map(c => `<div class="dr-cat">${c.n}</div>` + c.items.map(t => {
            const r = P.peek(t.id), st = r.listens ? 'l' : (r.pos > 5 ? 'p' : ''), rv = (r.revisions || []).length;
            return `<a href="${R}${t.href}" class="dr-t ${t.id === cur ? 'cur' : ''}" data-q="${(t.title + ' ' + t.cat).toLowerCase()}"><i class="st ${st}"></i><span>${t.title}</span>${rv ? `<em>📝${rv}</em>` : ''}</a>`;
          }).join('')).join('') + '</div>';
        }).join('');
        d.innerHTML = `<div class="dr-head"><input type="search" placeholder="Jump to topic…"><button class="dr-x" aria-label="Close">×</button></div><div class="dr-body">${segs}</div>`;
        document.body.appendChild(d);
        const bg = document.createElement('div'); bg.id = 'drawer-bg'; document.body.appendChild(bg);
        bg.onclick = d.querySelector('.dr-x').onclick = () => document.body.classList.remove('dr-open');
        const inp = d.querySelector('input');
        inp.addEventListener('input', () => { const q = inp.value.trim().toLowerCase(); d.querySelectorAll('.dr-t').forEach(a => a.hidden = q && !a.dataset.q.includes(q)); d.querySelectorAll('.dr-cat').forEach(c => { let n = c.nextElementSibling, any = false; while (n && n.classList.contains('dr-t')) { if (!n.hidden) any = true; n = n.nextElementSibling; } c.hidden = !any; }); });
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const a = d.querySelector('.dr-t:not([hidden])'); if (a) location.href = a.href; } if (e.key === 'Escape') document.body.classList.remove('dr-open'); });
      }
      document.body.classList.toggle('dr-open');
      if (document.body.classList.contains('dr-open')) { const c = d.querySelector('.cur'); if (c) c.scrollIntoView({ block: 'center' }); setTimeout(() => d.querySelector('input').focus(), 50); }
    });
    document.addEventListener('keydown', e => { if (e.key === 't' && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); btn.click(); } });
  }

  /* ---------- toast ---------- */
  let tt;
  function toast(msg, undo) {
    let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
    el.innerHTML = ''; el.append(msg);
    if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { undo(); el.hidden = true; }; el.append(b); }
    el.hidden = false; clearTimeout(tt); tt = setTimeout(() => { el.hidden = true; }, 5000);
  }


  /* ---------- MCQ renderer (topic page + study hub) ----------
     qs: [{t:'mtf', s, i:[{a,x,e}]} | {t:'sba', s, o:[..], a, e}], each item may carry .tid/.n/.title for cross-topic practice.
     get(q) -> saved result or null; put(q, res) stores {s, m, p, at}. */
  function mcqRender(box, qs, get, put, opts) {
    opts = opts || {};
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const max = q => q.t === 'mtf' ? q.i.length : 1;
    function score(q, p) { return q.t === 'mtf' ? q.i.reduce((n, it, j) => n + (p[j] === (it.a ? 1 : 0) ? 1 : 0), 0) : (p[0] === q.a ? 1 : 0); }
    function one(q, k) {
      const res = get(q), done = !!res, p = done ? res.p.slice() : [];
      const el = document.createElement('div'); el.className = 'mq-card' + (done ? ' done' : '');
      const head = `<div class="mq-s"><span class="mq-n">${k + 1}</span><div>${opts.showTopic && q.title ? `<a class="mq-t" href="${q.href}">${esc(q.title)}</a>` : ''}${esc(q.s)}${q.t === 'sba' ? ' <em>(single best answer)</em>' : ' <em>(true / false)</em>'}</div></div>`;
      let body = '';
      if (q.t === 'mtf') body = q.i.map((it, j) => {
        const pick = p[j], ok = done ? (pick === (it.a ? 1 : 0)) : null;
        return `<div class="mq-i ${done ? (ok ? 'ok' : 'bad') : ''}" data-j="${j}"><span class="mq-l">${String.fromCharCode(97 + j)}</span><span class="mq-x">${esc(it.x)}</span><span class="mq-b"><button data-v="1" class="${pick === 1 ? 'on' : ''}">T</button><button data-v="0" class="${pick === 0 ? 'on' : ''}">F</button></span>${done ? `<div class="mq-e"><b>${it.a ? 'True' : 'False'}.</b> ${esc(it.e || '')}</div>` : ''}</div>`;
      }).join('');
      else body = q.o.map((o, j) => `<button class="mq-o ${done ? (j === q.a ? 'ok' : (p[0] === j ? 'bad' : '')) : ''}" data-j="${j}"><span class="mq-l">${'ABCDE'[j]}</span>${esc(o)}</button>`).join('') + (done ? `<div class="mq-e"><b>Answer ${'ABCDE'[q.a]}.</b> ${esc(q.e || '')}</div>` : '');
      const foot = done ? `<div class="mq-f"><b>${res.s}/${res.m}</b><button class="pill" data-retry>Try again</button></div>` : (q.t === 'mtf' ? `<div class="mq-f"><span class="mut">Mark all ${q.i.length} statements</span></div>` : '');
      el.innerHTML = head + body + foot;
      const finish = () => { put(q, { s: score(q, p), m: max(q), p: p.slice(), at: Date.now() }); repaint(); };
      if (!done) {
        el.querySelectorAll('.mq-b button').forEach(b => b.onclick = () => {
          const j = +b.closest('.mq-i').dataset.j; p[j] = +b.dataset.v;
          b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
          if (q.i.every((_, i) => p[i] === 0 || p[i] === 1)) finish();
        });
        el.querySelectorAll('.mq-o').forEach(b => b.onclick = () => { p[0] = +b.dataset.j; finish(); });
      } else el.querySelector('[data-retry]').onclick = () => { put(q, null); repaint(); };
      return el;
    }
    function repaint() {
      box.innerHTML = '';
      if (!qs.length) { box.innerHTML = '<div class="pending">MCQs for this topic come with its revision notes.</div>'; return; }
      let s = 0, m = 0, n = 0; qs.forEach(q => { const r = get(q); if (r) { s += r.s; m += r.m; n++; } });
      const top = document.createElement('div'); top.className = 'mq-top';
      top.innerHTML = `<b>${qs.length} questions</b><span>${n} answered${m ? ` · score <b>${Math.round(s / m * 100)}%</b> (${s}/${m})` : ''}</span><span class="sp"></span>${n ? '<button class="pill" data-reset>Reset all</button>' : ''}`;
      box.append(top);
      const rb = top.querySelector('[data-reset]'); if (rb) rb.onclick = () => { qs.forEach(q => put(q, null)); repaint(); };
      qs.forEach((q, k) => box.append(one(q, k)));
      if (opts.onPaint) opts.onPaint(s, m, n);
    }
    repaint();
    return { repaint };
  }

  function init() { drawer(); paintMini(); }
  document.addEventListener('podcast:synced', paintMini);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return { srs, cards, exam, toast, paintMini, startOfDay, DAY, mcqRender };
})();
