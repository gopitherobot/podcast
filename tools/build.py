#!/usr/bin/env python3
"""Build the combined Podcast site (Primary + Final FRCA).

    python3 tools/build.py                 # all pages
    python3 tools/build.py --pdf           # + PDFs for every topic that has notes
    python3 tools/build.py --pdf --only primary/pharmacology-propofol-and-thiopentone

Inputs:  tools/site.json, data/<seg>/topics.json, data/<seg>/segments/<src>.json, notes/<seg>/<src>.md
Outputs: index.html, <seg>/<slug>.html, assets/*, pdf/<seg>/<slug>.pdf (notes + full transcript)
Audio is streamed from the segment's audio_base (the original podcast repos on the same Pages host).
"""
import json, os, sys, re, html, shutil, subprocess, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from recut import recut
from corrections import fix
E = html.escape
CFG = json.load(open(os.path.join(HERE, 'site.json'), encoding='utf-8'))
V = '5'

def fmt(t): t = int(t); return f'{t // 60}:{t % 60:02d}'

def url_slug(src, seg):
    s = re.sub(r'^(PrimFRCA|FinalFRCA)', '', src)
    s = re.sub(r'[^A-Za-z0-9]+', '-', s).strip('-').lower()
    return s

def split_cards(md):
    """Pull '## Flashcards' (lines '- front :: back') out of the notes markdown."""
    m = re.search(r'^## Flashcards\s*$(.*?)(?=^## |\Z)', md, flags=re.M | re.S)
    if not m: return md, []
    cards = []
    for line in m.group(1).splitlines():
        line = line.strip()
        if line.startswith(('- ', '* ')) and '::' in line:
            f, b = line[2:].split('::', 1); cards.append(dict(f=f.strip(), b=b.strip()))
    return md[:m.start()] + md[m.end():], cards

def split_mcqs(md):
    """Pull '## MCQs' out of the notes. Stems are '### ' headings.
    MTF item: '- T :: statement :: explanation' (or F). SBA stem: '### SBA: stem', options '- A :: text', then '- Answer :: C :: explanation'."""
    m = re.search(r'^## MCQs?\s*$(.*?)(?=^## |\Z)', md, flags=re.M | re.S)
    if not m: return md, []
    qs, cur = [], None
    for line in m.group(1).splitlines():
        line = line.strip()
        if line.startswith('### '):
            stem = re.sub(r'^\d+[.)]\s*', '', line[4:].strip())
            if stem.upper().startswith('SBA:'): cur = dict(t='sba', s=stem[4:].strip(), o=[], a=0, e='')
            else: cur = dict(t='mtf', s=stem, i=[])
            qs.append(cur)
        elif cur and line.startswith(('- ', '* ')) and '::' in line:
            parts = [x.strip() for x in line[2:].split('::')]
            k = parts[0].upper()
            if cur['t'] == 'mtf' and k in ('T', 'F', 'TRUE', 'FALSE'):
                cur['i'].append(dict(a=k.startswith('T'), x=parts[1], e=parts[2] if len(parts) > 2 else ''))
            elif cur['t'] == 'sba' and k == 'ANSWER':
                cur['a'] = 'ABCDE'.index(parts[1].strip().upper()[0]); cur['e'] = parts[2] if len(parts) > 2 else ''
            elif cur['t'] == 'sba' and len(k) == 1 and k in 'ABCDE':
                cur['o'].append(parts[1])
    qs = [q for q in qs if (q['t'] == 'mtf' and q['i']) or (q['t'] == 'sba' and q['o'])]
    return md[:m.start()] + md[m.end():], qs

def md_to_html(path):
    if not os.path.exists(path): return None, [], []
    md, cards = split_cards(open(path, encoding='utf-8').read())
    md, mcqs = split_mcqs(md)
    out = subprocess.run(['pandoc', '-f', 'gfm', '-t', 'html5', '--wrap=none'], input=md, capture_output=True, text=True, check=True).stdout
    out = re.sub(r'^\s*<h1[^>]*>.*?</h1>', '', out, count=1, flags=re.S)
    out = re.sub(r'(<h2[^>]*>\s*(?:The )?gist[^<]*</h2>)(.*?)(?=<h2)', r'<div class="gist">\1\2</div>', out, count=1, flags=re.I | re.S)
    return out, cards, mcqs

def load():
    segs = []
    for sg in CFG['segments']:
        topics = json.load(open(os.path.join(ROOT, 'data', sg['id'], 'topics.json'), encoding='utf-8'))
        for t in topics:
            t['src'] = t['slug']; t['slug'] = url_slug(t['src'], sg['id']); t['seg'] = sg['id']
            t['id'] = sg['id'] + '/' + t['slug']
            t['title'] = sg.get('titles', {}).get(t['src'], t['title'])
            raw = json.load(open(os.path.join(ROOT, 'data', sg['id'], 'segments', t['src'] + '.json'), encoding='utf-8'))
            for s in raw: s['text'] = fix(s['text'])
            t['segs'] = raw; t['cut'] = recut(raw); t['dur'] = raw[-1]['end']
            t['notes'], t['cards'], t['mcqs'] = md_to_html(os.path.join(ROOT, 'notes', sg['id'], t['src'] + '.md'))
            t['segName'] = sg['name']; t['href'] = f"{sg['id']}/{t['slug']}.html"
            t['pdf'] = os.path.exists(os.path.join(ROOT, 'pdf', sg['id'], t['slug'] + '.pdf'))
            t['audio_url'] = sg['audio_base'] + t['audio'].replace(' ', '%20')
            t['color'] = sg['colors'].get(t['category'], sg['accent'])
        segs.append(dict(sg, topics=topics))
    return segs

def seg_html(u): return f'<span class="seg" data-t="{u["start"]}">{E(u["text"])}</span> '

def paragraphs(units, per=4):
    out, cur = [], []
    for i, u in enumerate(units):
        cur.append(u)
        gap = units[i + 1]['start'] - u['end'] if i + 1 < len(units) else 0
        if len(cur) >= per or gap > 1.2: out.append(cur); cur = []
    if cur: out.append(cur)
    return out

def qa_html(t):
    cut = t['cut']; parts = []
    if cut['intro']:
        parts.append('<div class="intro"><span class="lbl">Introduction / case</span>' + ''.join(seg_html(u) for u in cut['intro']) + '</div>')
    for i, c in enumerate(cut['qa'], 1):
        a = ''.join('<p>' + ''.join(seg_html(u) for u in p) + '</p>' for p in paragraphs(c['a']))
        parts.append(f'<div class="card" id="q{i}"><div class="que"><span class="qn">Q{i}</span><div>{"".join(seg_html(u) for u in c["q"])}</div></div><div class="ans">{a}</div></div>')
    return ''.join(parts)

def topnav(root, here=''):
    segs = ''.join(f'<a href="{root}{s["id"]}/index.html" class="{ "on" if here == s["id"] else "" }" style="--c:{s["accent"]}"><i class="segdot"></i>{E(s["name"].split()[0])}</a>' for s in CFG['segments'])
    return (f'<nav class="topnav"><a class="brand" href="{root}index.html">🎧 Podcast</a><div class="tn-links"><a href="{root}index.html" class="{ "on" if here == "home" else "" }">Dashboard</a>{segs}'
            f'<a href="{root}study.html" class="{ "on" if here == "study" else "" }">Study</a></div>'
            f'<button id="btn-drawer" class="tn-btn" title="All topics (t)">☰ Topics</button><span class="sp"></span><span id="cd-mini"></span><span id="acct"></span></nav>')

def scripts(root, *extra):
    base = ['config.js', 'catalog.js', 'store.js', 'auth.js', 'app.js'] + list(extra)
    return ''.join(f'<script src="{root}assets/{f}?v={V}"></script>' for f in base)

def topic_page(sg, t, prev, nxt, idx):
    pdf_href = f'../pdf/{sg["id"]}/{t["slug"]}.pdf'
    head = f'<div class="doc-head"><small>{E(sg["name"])} · {E(t["category"])}</small><h1>{E(t["title"])}</h1></div>'
    notes = (f'<article class="paper">{head}{t["notes"]}</article>' if t['notes'] else
             f'<article class="paper">{head}<div class="pending"><b>Revision notes for this topic are being written.</b><br>Every examiner question and model answer is in the transcript on the left, synced to the audio. Use the 🎤 Viva self-test to practise it now.</div></article>')
    pdfbtns = (f'<a class="pill" href="{pdf_href}" download title="Notes + full transcript">⬇ PDF</a><button class="pill" id="btn-pdfview" title="Show the PDF pages">PDF view</button>') if t['pdf'] else ''
    pdf_frame = f'<iframe id="notes-pdf" hidden data-src="{pdf_href}#view=FitH" title="PDF"></iframe>' if t['pdf'] else ''
    data = dict(id=t['id'], seg=sg['id'], segName=sg['name'], slug=t['slug'], title=t['title'], category=t['category'],
                prev=dict(href=f'../{prev["href"]}', title=prev['title']) if prev else None,
                next=dict(href=f'../{nxt["href"]}', title=nxt['title']) if nxt else None)
    same = [x for x in sg['topics'] if x['category'] == t['category'] and x is not t]
    related = ''.join(f'<a href="../{x["href"]}">{E(x["title"])}</a>' for x in same[:8])
    conf = ''.join(f'<button data-c="{i}"><b>{i}</b><span>{l}</span></button>' for i, l in [(1, 'Lost'), (2, 'Shaky'), (3, 'OK'), (4, 'Good'), (5, 'Solid')])
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{E(t["title"])} · {E(sg["name"])} · Podcast</title>
<link rel="stylesheet" href="../assets/site.css?v={V}"><style>:root{{--acc:{t["color"]}}}</style>
</head><body class="topic" data-pane="left">
{topnav('../', sg['id'])}
<header class="top">
  <div class="row1">
    <div class="ttl"><div class="crumbs"><a href="index.html">{E(sg["name"])}</a> › <a href="index.html#cat-{slugify(t["category"])}">{E(t["category"])}</a> · {idx}/{len(sg["topics"])}</div><h1>{E(t["title"])}</h1></div>
    <div class="chips"><span class="chip" title="Completed listens">🎧 <b id="st-listens">0</b>×</span><span class="chip" title="Revisions logged">📝 <b id="st-revs">0</b></span><span class="chip" title="Confidence">  <b id="st-conf">—</b></span><span class="chip" title="Next spaced-repetition review">🔁 <b id="st-due">—</b></span><span class="chip" title="Listening time">⏱ <b id="st-time">0 min</b></span>
      <span class="revwrap"><button class="pill" id="btn-rev">Log revision</button><div id="revpop" hidden><div class="rp-h">How confident are you on this topic now?</div><div class="rp-b">{conf}</div><div class="rp-f">Sets your next review: 1–2 → tomorrow · 3 → same gap · 4–5 → longer gap</div></div></span></div>
  </div>
  <audio id="audio" src="{t["audio_url"]}" preload="metadata"></audio>
  <div class="transport">
    <button id="btn-back" title="Back 15 s">↺15</button><button id="btn-play" title="Play/pause (space)">▶</button><button id="btn-fwd" title="Forward 15 s">15↻</button><button id="btn-speed" title="Speed ([ ])">1×</button>
    <div class="timeline"><span id="t-cur">0:00</span><div class="track"><div class="rail"></div><div id="bar-fill"></div><div id="ticks"></div><input id="bar" type="range" min="0" max="1000" value="0" aria-label="Seek"></div><span id="t-dur">{fmt(t["dur"])}</span></div>
    <button class="pill" id="btn-auto" title="Play the next topic when this ends">Autoplay next</button>
  </div>
  <div class="sw"><button data-pane="left" class="on">Podcast Q&amp;A</button><button data-pane="right">Notes · Cards · Marks</button></div>
</header>
<div class="split">
  <section class="col" id="col-left">
    <div class="colbar"><select id="qjump" aria-label="Jump to question"></select><span id="qpos"></span><span class="sp"></span>
      <button class="pill" id="btn-selftest" title="Hear each question, answer aloud, then reveal">🎤 Viva self-test</button>
      <button class="pill" id="btn-follow" title="Keep the spoken sentence in view">Follow</button>
      <button class="pill" id="btn-practice" title="Blur answers so you answer first">Hide answers</button>
      <input id="search" type="search" placeholder="Search ( / )"><span id="hits"></span></div>
    <div id="stpanel" hidden></div>
    <div class="scroll" id="qa-scroll"><div id="resume" hidden>Resume from <b></b>? <button class="go">Resume</button><button class="x" aria-label="Dismiss">×</button></div>
      <div id="marktb" hidden><button data-a="b" title="Bookmark">🔖</button><button data-a="y" class="hy" title="Yellow"></button><button data-a="g" class="hg" title="Green"></button><button data-a="p" class="hp" title="Pink"></button><button data-a="n" title="Add note">📝</button><button data-a="x" title="Clear">✕</button></div>
      <div id="qa">{qa_html(t)}</div>
      <div class="related"><b>More in {E(t["category"])}</b>{related}</div></div>
  </section>
  <section class="col" id="col-right">
    <div class="colbar"><button class="rtab on" data-p="r-notes">Notes</button><button class="rtab" data-p="r-cards">Flashcards <i id="cd-count"></i></button><button class="rtab" data-p="r-mcq">MCQs <i id="mq-count"></i></button><button class="rtab" data-p="r-marks">My marks <i id="mk-count"></i></button><span class="sp"></span>{pdfbtns}</div>
    <div class="rpane" id="r-notes"><div class="scroll notes-wrap" id="notes-html">{notes}</div>{pdf_frame}</div>
    <div class="rpane scroll" id="r-cards" hidden><div id="cards"></div></div>
    <div class="rpane scroll" id="r-mcq" hidden><div id="mcq"></div></div>
    <div class="rpane scroll" id="r-marks" hidden><div id="marks-list"></div></div>
  </section>
</div>
<footer class="foot">{f'<a class="fprev" href="{data["prev"]["href"]}"><small>Previous</small>← {E(prev["title"])}</a>' if prev else '<span></span>'}<div id="caption"></div>{f'<a class="fnext" href="{data["next"]["href"]}"><small>Next</small>{E(nxt["title"])} →</a>' if nxt else '<span></span>'}</footer>
<div id="toast" hidden></div>
<script>window.ROOT='../';window.TOPIC={json.dumps(data, ensure_ascii=False)};window.CARDS={json.dumps(t["cards"], ensure_ascii=False)};window.MCQS={json.dumps(t["mcqs"], ensure_ascii=False)};</script>
{scripts('../', 'topic.js')}
</body></html>'''

def topic_cards(sg, link):
    cats = []
    for t in sg['topics']:
        if t['category'] not in cats: cats.append(t['category'])
    blocks = []
    for c in cats:
        items = [t for t in sg['topics'] if t['category'] == c]
        col = sg['colors'].get(c, sg['accent'])
        cards = ''.join(
            f'<a class="tc" data-id="{t["id"]}" href="{link(t)}"><span class="tt">{E(t["title"])}</span>'
            f'<span class="meta"><span>{len(t["cut"]["qa"])} Qs</span><span>{fmt(t["dur"])}</span>{"<span>📄 notes</span>" if t["notes"] else ""}{f"<span>🃏 {len(t['cards'])}</span>" if t['cards'] else ""}{f"<span>✅ {len(t['mcqs'])} MCQ</span>" if t.get('mcqs') else ""}</span>'
            f'<span class="badges"></span><span class="bar"><i></i></span></a>' for t in items)
        blocks.append(f'<section class="cat" id="cat-{slugify(c)}" style="--c:{col}"><h3><span class="dot"></span>{E(c)} <span class="cnt"></span></h3><div class="grid">{cards}</div></section>')
    return cats, ''.join(blocks)

def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def page_head(title, root, cls):
    return (f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">\n'
            f'<title>{E(title)}</title>\n<link rel="stylesheet" href="{root}assets/site.css?v={V}">\n</head><body class="home {cls}">\n')

def site_footer(root):
    links = ' · '.join(f'<a href="{root}{s["id"]}/index.html">{E(s["name"])} topics</a>' for s in CFG['segments'])
    return (f'<footer class="sitefoot"><div class="fl"><a href="{root}index.html">Dashboard</a> · {links} · <a href="{root}study.html">Study hub</a></div>'
            f'<div>Progress is saved in this browser and synced to your account when you sign in. <button id="exp">Export progress</button><label>Import<input type="file" id="imp" accept="application/json" hidden></label><span id="bmsg"></span></div>'
            f'<div class="keys">Keys on a topic page: <b>Space</b> play/pause · <b>← →</b> seek · <b>[ ]</b> speed · <b>/</b> search · <b>b</b> bookmark · <b>t</b> topics · <b>n p</b> next/previous</div></footer>')

def home_page(segs):
    total = sum(len(s['topics']) for s in segs); hours = sum(t['dur'] for s in segs for t in s['topics']) / 3600
    segcards = []
    for sg in segs:
        cats, _ = topic_cards(sg, lambda t: t['href'])
        segh = sum(t['dur'] for t in sg['topics']) / 3600
        rows = ''.join(f'<a class="sc-cat" href="{sg["id"]}/index.html#cat-{slugify(c)}" data-cat="{E(c)}" style="--c:{sg["colors"].get(c, sg["accent"])}"><span>{E(c)}</span><em></em><div class="pb"><i></i></div></a>' for c in cats)
        segcards.append(f'<section class="segcard" data-seg="{sg["id"]}" style="--c:{sg["accent"]}"><a class="sc-head" href="{sg["id"]}/index.html"><div class="t">{E(sg["name"])} podcasts</div><div class="s">{len(sg["topics"])} topics · {segh:.1f} h</div><div class="sc-n"><b class="sc-heard">0</b>/{len(sg["topics"])} listened · <b class="sc-rev">0</b> revised · <b class="sc-due">0</b> due</div><div class="pb"><i></i></div><span class="go">Open topics →</span></a><div class="sc-cats">{rows}</div></section>')
    return page_head(f'Dashboard · {CFG["name"]}', '', 'dashpage') + f'''{topnav('', 'home')}
<div class="wrap">
<div class="hero"><div><h1>Dashboard</h1><p>{total} topics · {hours:.0f} hours · {E(CFG["subtitle"])}</p></div></div>
<div id="plan" class="plan"></div>
<div class="quick"><a id="cont" href="#"></a><a id="next-new" href="#"></a></div>
<div id="due" class="due" hidden></div>
<div class="dash">
  <div class="stat"><div class="n" id="d-heard">0/{total}</div><div class="l">topics listened</div><div class="pb"><i id="d-heard-bar"></i></div></div>
  <div class="stat"><div class="n" id="d-listens">0</div><div class="l">total listens (incl. repeats)</div></div>
  <div class="stat"><div class="n" id="d-revised">0</div><div class="l">topics revised · <span id="d-revs">0</span> revisions</div></div>
  <div class="stat"><div class="n" id="d-time">0 min</div><div class="l">listening time</div></div>
  <div class="stat"><div class="n" id="d-mcq">–</div><div class="l">MCQ score · <span id="d-mcqn">0</span> answered</div></div>
</div>
<h2 class="sec-h">Podcasts</h2>
<div class="segcards">{"".join(segcards)}</div>
{site_footer('')}
</div>
<script>window.ROOT='';</script>
{scripts('', 'home.js')}
</body></html>'''

def seg_page(sg):
    cats, blocks = topic_cards(sg, lambda t: t['slug'] + '.html')
    segh = sum(t['dur'] for t in sg['topics']) / 3600
    jump = ''.join(f'<a href="#cat-{slugify(c)}" style="--c:{sg["colors"].get(c, sg["accent"])}">{E(c)}</a>' for c in cats)
    opts = [('all', 'All topics'), ('new', 'Not started'), ('prog', 'In progress'), ('heard', 'Listened'), ('unrev', 'Listened, not revised'), ('rev', 'Revised'), ('due', 'Review due'), ('weak', 'Low confidence (1–2★)'), ('notes', 'Has notes')]
    other = [s for s in CFG['segments'] if s['id'] != sg['id']]
    return page_head(f'{sg["name"]} podcasts · {CFG["name"]}', '../', 'segpage') + f'''{topnav('../', sg['id'])}
<div class="wrap" style="--c:{sg["accent"]}">
<div class="hero seghero"><div><div class="crumbs"><a href="../index.html">Dashboard</a> › {E(sg["name"])}</div><h1>{E(sg["name"])} podcasts</h1><p>{len(sg["topics"])} topics · {segh:.1f} hours · <span id="sg-heard">0</span> listened · <span id="sg-rev">0</span> revised</p><div class="pb big"><i id="sg-bar"></i></div></div><span class="sp"></span>{"".join(f'<a class="pill" href="../{o["id"]}/index.html">{E(o["name"])} →</a>' for o in other)}</div>
<div class="quick"><a id="next-new" href="#"></a></div>
<div class="catjump">{jump}</div>
<div class="tools"><input id="filter" type="search" placeholder="Filter {E(sg["name"])} topics…"><select id="show">{"".join(f'<option value="{v}">{l}</option>' for v, l in opts)}</select></div>
<div class="segpane" data-seg="{sg["id"]}">{blocks}</div>
{site_footer('../')}
</div>
<script>window.ROOT='../';window.SEG='{sg["id"]}';</script>
{scripts('../', 'home.js')}
</body></html>'''

def study_page():
    tabs = [('due', '🔁 Due reviews'), ('cards', '🃏 Flashcards'), ('mcq', '✅ MCQ practice'), ('marks', '🔖 Bookmarks & highlights'), ('tests', '🎤 Self-test results'), ('conf', '★ Confidence map')]
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Study hub · Podcast</title><link rel="stylesheet" href="assets/site.css?v={V}"></head><body class="home study">
{topnav('', 'study')}
<div class="wrap"><div class="hero"><div><h1>Study hub</h1><p>Everything that needs your attention, across all 193 topics.</p></div></div>
<div class="stabs">{"".join(f'<button class="stab" data-t="{k}">{l}</button>' for k, l in tabs)}</div>
{"".join(f'<section class="spane" id="{k}" hidden></section>' for k, _ in tabs)}
</div>
<script>window.ROOT='';</script>
<script src="assets/cards.js?v={V}"></script><script src="assets/mcqs.js?v={V}"></script>
{scripts('', 'study.js')}
</body></html>'''

def mcq_pdf(qs):
    if not qs: return ''
    out, key = ['<h2>MCQs</h2>'], ['<h3>Answers and explanations</h3>']
    for n, q in enumerate(qs, 1):
        if q['t'] == 'mtf':
            out.append(f'<div class="mq"><b>{n}. {E(q["s"])}</b><ol type="a">' + ''.join(f'<li>{E(i["x"])}</li>' for i in q['i']) + '</ol></div>')
            key.append(f'<div class="mq"><b>{n}.</b> ' + ' '.join(f'({chr(97+j)}) <b>{"T" if i["a"] else "F"}</b>{": " + E(i["e"]) if i["e"] else ""}' for j, i in enumerate(q['i'])) + '</div>')
        else:
            out.append(f'<div class="mq"><b>{n}. {E(q["s"])}</b> <i>(single best answer)</i><ol type="A">' + ''.join(f'<li>{E(o)}</li>' for o in q['o']) + '</ol></div>')
            key.append(f'<div class="mq"><b>{n}. {"ABCDE"[q["a"]]}</b>{" · " + E(q["e"]) if q["e"] else ""}</div>')
    return ''.join(out) + ''.join(key)

def pdf_html(sg, t):
    cut = t['cut']; qa = []
    if cut['intro']: qa.append('<div class="intro"><b>Introduction / case.</b> ' + ' '.join(E(u['text']) for u in cut['intro']) + '</div>')
    for i, c in enumerate(cut['qa'], 1):
        a = ''.join('<p>' + ' '.join(E(u['text']) for u in p) + '</p>' for p in paragraphs(c['a']))
        qa.append(f'<div class="qa"><div class="q"><span>Q{i}</span> {" ".join(E(u["text"]) for u in c["q"])} <em>{fmt(c["q"][0]["start"])}</em></div><div class="a">{a}</div></div>')
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>{E(t["title"])}</title><style>.mq{{margin:6px 0 10px;break-inside:avoid;font-size:10pt}}.mq ol{{margin:3px 0 0 24px}}
@page{{size:A4;margin:15mm 14mm}}
body{{font-family:"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:10.3pt;color:#1e293b;line-height:1.5}}
.cover{{border-bottom:3px solid #0f766e;padding-bottom:8px;margin-bottom:14px}}.cover small{{color:#0f766e;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:8.5pt}}
.cover h1{{font-size:19pt;margin:2px 0}}.cover p{{color:#64748b;font-size:8.5pt;margin:0}}
h2{{font-size:13pt;color:#0f766e;border-bottom:1.5px solid #99f6e4;padding-bottom:2px;margin:16px 0 6px;break-after:avoid}}
h3{{font-size:11pt;color:#1e3a5f;margin:10px 0 4px;break-after:avoid}}
ul,ol{{margin:3px 0 7px;padding-left:18px}}li{{margin:1px 0}}
table{{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:9.2pt}}tr{{break-inside:avoid}}th,td{{border:1px solid #cbd5e1;padding:4px 6px;vertical-align:top;text-align:left}}th{{background:#f0fdfa}}
blockquote{{background:#eff6ff;border-left:3px solid #3b82f6;margin:6px 0;padding:5px 10px}}
.gist{{background:#ecfdf5;border:1px solid #a7f3d0;border-radius:6px;padding:2px 12px 6px}}.gist h2{{border:none}}
.part{{break-before:page}}
.intro{{background:#fef9c3;border-left:3px solid #f59e0b;padding:6px 10px;margin-bottom:10px;font-size:9.6pt}}
.qa{{margin-bottom:9px}}.q{{background:#1e3a5f;color:#fff;padding:5px 9px;border-radius:4px 4px 0 0;font-weight:600;break-after:avoid}}
.q span{{background:#3b82f6;border-radius:3px;padding:0 5px;font-size:8.5pt;margin-right:4px}}.q em{{float:right;font-style:normal;font-weight:400;color:#93c5fd;font-size:8.5pt}}
.a{{border:1px solid #e2e8f0;border-top:none;padding:5px 10px 2px;font-size:9.8pt}}.a p{{margin:0 0 5px}}
</style></head><body>
<div class="cover"><small>{E(sg["name"])} · {E(t["category"])}</small><h1>{E(t["title"])}</h1><p>{len(cut["qa"])} viva questions · {fmt(t["dur"])} audio · Part 1: revision notes · Part 2: complete podcast transcript</p></div>
{t["notes"] or ""}
{('<h2>Flashcards</h2><table><tr><th style="width:42%">Question</th><th>Answer</th></tr>' + ''.join(f'<tr><td>{E(c["f"])}</td><td>{E(c["b"])}</td></tr>' for c in t["cards"]) + '</table>') if t["cards"] else ""}
{mcq_pdf(t["mcqs"])}
<div class="part"><h2>Part 2 · Complete podcast transcript (viva Q&amp;A)</h2>{"".join(qa)}</div>
</body></html>'''

def chrome():
    for c in ('google-chrome', 'chromium', 'chromium-browser', 'chrome'):
        if shutil.which(c): return c
    sys.exit('Chrome/Chromium needed for --pdf')

def build(pdf=False, only=None):
    segs = load()
    os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
    for f in os.listdir(os.path.join(HERE, 'assets')):
        if f == 'config.js' and os.path.exists(os.path.join(ROOT, 'assets', f)): continue
        shutil.copy(os.path.join(HERE, 'assets', f), os.path.join(ROOT, 'assets', f))
    if pdf:
        tmp = tempfile.mkdtemp()
        for sg in segs:
            os.makedirs(os.path.join(ROOT, 'pdf', sg['id']), exist_ok=True)
            for t in sg['topics']:
                if not t['notes'] or (only and t['id'] not in only): continue
                h = os.path.join(tmp, 'p.html'); open(h, 'w', encoding='utf-8').write(pdf_html(sg, t))
                dst = os.path.join(ROOT, 'pdf', sg['id'], t['slug'] + '.pdf')
                subprocess.run([chrome(), '--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', f'--print-to-pdf={dst}', 'file://' + h], check=True, capture_output=True)
                t['pdf'] = True; print('pdf', t['id'])
    flat = [t for sg in segs for t in sg['topics']]
    for sg in segs:
        os.makedirs(os.path.join(ROOT, sg['id']), exist_ok=True)
        for i, t in enumerate(sg['topics']):
            k = flat.index(t)
            prev = flat[k - 1] if k > 0 else None; nxt = flat[k + 1] if k + 1 < len(flat) else None
            open(os.path.join(ROOT, sg['id'], t['slug'] + '.html'), 'w', encoding='utf-8').write(topic_page(sg, t, prev, nxt, i + 1))
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(home_page(segs))
    for sg in segs:
        open(os.path.join(ROOT, sg['id'], 'index.html'), 'w', encoding='utf-8').write(seg_page(sg))
    open(os.path.join(ROOT, 'study.html'), 'w', encoding='utf-8').write(study_page())
    cat = dict(segs=[dict(id=s['id'], name=s['name'], accent=s['accent']) for s in segs],
               topics=[dict(id=t['id'], seg=t['seg'], segName=t['segName'], cat=t['category'], title=t['title'], href=t['href'], dur=round(t['dur']), nq=len(t['cut']['qa']), notes=bool(t['notes']), color=t['color']) for t in flat])
    open(os.path.join(ROOT, 'assets', 'catalog.js'), 'w', encoding='utf-8').write('window.CATALOG=' + json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + ';')
    open(os.path.join(ROOT, 'assets', 'mcqs.js'), 'w', encoding='utf-8').write('window.ALLMCQS=' + json.dumps({t['id']: t['mcqs'] for t in flat if t['mcqs']}, ensure_ascii=False, separators=(',', ':')) + ';')
    open(os.path.join(ROOT, 'assets', 'cards.js'), 'w', encoding='utf-8').write('window.ALLCARDS=' + json.dumps({t['id']: t['cards'] for t in flat if t['cards']}, ensure_ascii=False, separators=(',', ':')) + ';')
    cfg = os.path.join(ROOT, 'assets', 'config.js')
    if not os.path.exists(cfg):
        open(cfg, 'w').write("/* Fill these in to switch on accounts (see SETUP-LOGIN.md). Leave empty for guest-only mode. */\nwindow.PODCAST_CONFIG = { supabaseUrl: '', supabaseAnonKey: '' };\n")
    print('built', len(flat), 'topics;', sum(1 for t in flat if t['notes']), 'with notes;', sum(1 for t in flat if t['pdf']), 'with PDF')

if __name__ == '__main__':
    a = sys.argv[1:]
    build(pdf='--pdf' in a, only=a[a.index('--only') + 1:] if '--only' in a else None)
