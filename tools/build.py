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
V = '3'

def fmt(t): t = int(t); return f'{t // 60}:{t % 60:02d}'

def url_slug(src, seg):
    s = re.sub(r'^(PrimFRCA|FinalFRCA)', '', src)
    s = re.sub(r'[^A-Za-z0-9]+', '-', s).strip('-').lower()
    return s

def md_to_html(path):
    if not os.path.exists(path): return None
    out = subprocess.run(['pandoc', '-f', 'gfm', '-t', 'html5', '--wrap=none', path], capture_output=True, text=True, check=True).stdout
    out = re.sub(r'^\s*<h1[^>]*>.*?</h1>', '', out, count=1, flags=re.S)
    out = re.sub(r'(<h2[^>]*>\s*(?:The )?gist[^<]*</h2>)(.*?)(?=<h2)', r'<div class="gist">\1\2</div>', out, count=1, flags=re.I | re.S)
    return out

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
            t['notes'] = md_to_html(os.path.join(ROOT, 'notes', sg['id'], t['src'] + '.md'))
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

def topic_page(sg, t, prev, nxt, idx):
    pdf_href = f'../pdf/{sg["id"]}/{t["slug"]}.pdf'
    if t['notes']:
        notes = f'<article class="paper"><div class="doc-head"><small>{E(sg["name"])} · {E(t["category"])}</small><h1>{E(t["title"])}</h1></div>{t["notes"]}</article>'
    else:
        notes = (f'<article class="paper"><div class="doc-head"><small>{E(sg["name"])} · {E(t["category"])}</small><h1>{E(t["title"])}</h1></div>'
                 f'<div class="pending"><b>Revision notes for this topic are being written.</b><br>The full transcript is on the left. Every examiner question and answer is there, synced to the audio.</div></article>')
    pdfbtns = (f'<a class="pill" href="{pdf_href}" download>⬇ PDF</a><button class="pill" id="btn-pdfview" title="Show the actual PDF pages">PDF view</button>') if t['pdf'] else ''
    pdf_frame = f'<iframe id="notes-pdf" hidden data-src="{pdf_href}#view=FitH" title="PDF"></iframe>' if t['pdf'] else ''
    data = dict(id=t['id'], seg=sg['id'], segName=sg['name'], slug=t['slug'], title=t['title'], category=t['category'],
                prev=dict(href=f'../{prev["seg"]}/{prev["slug"]}.html', title=prev['title']) if prev else None,
                next=dict(href=f'../{nxt["seg"]}/{nxt["slug"]}.html', title=nxt['title']) if nxt else None)
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{E(t["title"])} · {E(sg["name"])} · Podcast</title>
<link rel="stylesheet" href="../assets/site.css?v={V}"><style>:root{{--acc:{t["color"]}}}</style>
</head><body class="topic" data-pane="left">
<header class="top">
  <div class="row1">
    <div class="crumbs"><a href="../index.html">Podcast</a> › <a href="../index.html#{sg["id"]}">{E(sg["name"])}</a> › {E(t["category"])} · {idx} of {len(sg["topics"])}</div>
    <div class="chips"><span class="chip">🎧 Listened <b id="st-listens">0</b>×</span><span class="chip">📝 Revisions <b id="st-revs">0</b></span><span class="chip">⏱ <b id="st-time">0 min</b></span><span class="chip">Last <b id="st-last">—</b></span></div>
  </div>
  <h1>{E(t["title"])}</h1>
  <audio id="audio" src="{t["audio_url"]}" preload="metadata"></audio>
  <div class="transport">
    <button id="btn-back" title="Back 15 s">↺15</button><button id="btn-play" title="Play/pause (space)">▶</button><button id="btn-fwd" title="Forward 15 s">15↻</button><button id="btn-speed" title="Speed ([ ])">1×</button>
    <div class="timeline"><span id="t-cur">0:00</span><div class="track"><div class="rail"></div><div id="bar-fill"></div><input id="bar" type="range" min="0" max="1000" value="0" aria-label="Seek"></div><span id="t-dur">{fmt(t["dur"])}</span></div>
    <button class="pill" id="btn-auto" title="Play the next topic when this ends">Autoplay next</button>
  </div>
  <div class="sw"><button data-pane="left" class="on">Podcast Q&amp;A</button><button data-pane="right">Notes{" & PDF" if t["pdf"] else ""}</button></div>
</header>
<div class="split">
  <section class="col" id="col-left">
    <div class="colbar"><h2>Podcast · Q&amp;A</h2><span id="qpos"></span><span class="sp"></span>
      <button class="pill" id="btn-follow" title="Keep the spoken sentence in view">Follow</button>
      <button class="pill" id="btn-practice" title="Blur answers so you answer first">Practice</button>
      <input id="search" type="search" placeholder="Search… ( / )"><span id="hits"></span></div>
    <div class="scroll" id="qa-scroll"><div id="resume" hidden>Resume from <b></b>? <button class="go">Resume</button><button class="x" aria-label="Dismiss">×</button></div><div id="qa">{qa_html(t)}</div></div>
  </section>
  <section class="col" id="col-right">
    <div class="colbar"><h2>Revision notes</h2><span class="sp"></span>{pdfbtns}<button class="pill" id="btn-rev">Mark revision done</button></div>
    <div class="scroll notes-wrap" id="notes-html">{notes}</div>{pdf_frame}
  </section>
</div>
<footer class="foot">{f'<a href="{data["prev"]["href"]}">← {E(prev["title"])}</a>' if prev else ''}<div id="caption"></div>{f'<a href="{data["next"]["href"]}">{E(nxt["title"])} →</a>' if nxt else ''}</footer>
<div id="toast" hidden></div>
<script>window.TOPIC={json.dumps(data, ensure_ascii=False)};</script>
<script src="../assets/store.js?v={V}"></script><script src="../assets/topic.js?v={V}"></script>
</body></html>'''

def home_page(segs):
    tabs, panes, meta = [], [], {}
    total = sum(len(s['topics']) for s in segs); hours = sum(t['dur'] for s in segs for t in s['topics']) / 3600
    for sg in segs:
        cats = []
        for t in sg['topics']:
            if t['category'] not in cats: cats.append(t['category'])
        blocks = []
        for c in cats:
            items = [t for t in sg['topics'] if t['category'] == c]
            col = sg['colors'].get(c, sg['accent'])
            cards = ''.join(
                f'<a class="tc" data-id="{t["id"]}" href="{t["seg"]}/{t["slug"]}.html"><span class="tt">{E(t["title"])}</span>'
                f'<span class="meta"><span>{len(t["cut"]["qa"])} Qs</span><span>{fmt(t["dur"])}</span>{"<span>📄 notes</span>" if t["notes"] else ""}</span>'
                f'<span class="badges"></span><span class="bar"><i></i></span></a>' for t in items)
            blocks.append(f'<section class="cat" style="--c:{col}"><h3><span class="dot"></span>{E(c)} <span class="cnt"></span></h3><div class="grid">{cards}</div></section>')
            for t in items: meta[t['id']] = dict(d=round(t['dur']), s=sg['id'])
        segh = sum(t['dur'] for t in sg['topics']) / 3600
        tabs.append(f'<button class="segtab" data-seg="{sg["id"]}" style="--c:{sg["accent"]}"><div class="t">{E(sg["name"])} podcasts</div><div class="s">{len(sg["topics"])} topics · {segh:.1f} h · <span class="segp"></span></div><div class="pb"><i></i></div></button>')
        panes.append(f'<div class="segpane" id="pane-{sg["id"]}" data-seg="{sg["id"]}">{"".join(blocks)}</div>')
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{E(CFG["name"])} · {E(CFG["subtitle"])}</title>
<link rel="stylesheet" href="assets/site.css?v={V}">
</head><body class="home"><div class="wrap">
<div class="hero"><div><h1>🎧 {E(CFG["name"])}</h1><p>{E(CFG["subtitle"])} · {total} topics · {hours:.0f} hours · live Q&amp;A transcript, revision notes and PDFs</p></div></div>
<div class="dash">
  <div class="stat"><div class="n" id="d-heard">0/{total}</div><div class="l">topics listened at least once</div><div class="pb"><i id="d-heard-bar"></i></div></div>
  <div class="stat"><div class="n" id="d-listens">0</div><div class="l">total listens (incl. repeats)</div></div>
  <div class="stat"><div class="n" id="d-revised">0</div><div class="l">topics revised · <span id="d-revs">0</span> revisions</div></div>
  <div class="stat"><div class="n" id="d-time">0 min</div><div class="l">listening time</div></div>
  <div class="stat"><div class="n" id="d-prog">0</div><div class="l">in progress</div></div>
</div>
<a id="cont" href="#"></a>
<div class="segtabs">{"".join(tabs)}</div>
<div class="tools"><input id="filter" type="search" placeholder="Filter topics…"><select id="show"><option value="all">All topics</option><option value="new">Not started</option><option value="prog">In progress</option><option value="heard">Listened</option><option value="unrev">Listened, not revised</option><option value="rev">Revised</option><option value="notes">Has notes</option></select></div>
{"".join(panes)}
<div class="backup">Progress is saved in this browser. <button id="exp">Export progress</button><label>Import<input type="file" id="imp" accept="application/json" hidden></label><span id="bmsg"></span></div>
</div>
<script>window.META={json.dumps(meta)};</script>
<script src="assets/store.js?v={V}"></script><script src="assets/home.js?v={V}"></script>
</body></html>'''

def pdf_html(sg, t):
    cut = t['cut']; qa = []
    if cut['intro']: qa.append('<div class="intro"><b>Introduction / case.</b> ' + ' '.join(E(u['text']) for u in cut['intro']) + '</div>')
    for i, c in enumerate(cut['qa'], 1):
        a = ''.join('<p>' + ' '.join(E(u['text']) for u in p) + '</p>' for p in paragraphs(c['a']))
        qa.append(f'<div class="qa"><div class="q"><span>Q{i}</span> {" ".join(E(u["text"]) for u in c["q"])} <em>{fmt(c["q"][0]["start"])}</em></div><div class="a">{a}</div></div>')
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>{E(t["title"])}</title><style>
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
<div class="part"><h2>Part 2 · Complete podcast transcript (viva Q&amp;A)</h2>{"".join(qa)}</div>
</body></html>'''

def chrome():
    for c in ('google-chrome', 'chromium', 'chromium-browser', 'chrome'):
        if shutil.which(c): return c
    sys.exit('Chrome/Chromium needed for --pdf')

def build(pdf=False, only=None):
    segs = load()
    os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
    for f in os.listdir(os.path.join(HERE, 'assets')): shutil.copy(os.path.join(HERE, 'assets', f), os.path.join(ROOT, 'assets', f))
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
    print('built', len(flat), 'topics;', sum(1 for t in flat if t['notes']), 'with notes;', sum(1 for t in flat if t['pdf']), 'with PDF')

if __name__ == '__main__':
    a = sys.argv[1:]
    build(pdf='--pdf' in a, only=a[a.index('--only') + 1:] if '--only' in a else None)
