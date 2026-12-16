# Podcast: Primary & Final FRCA viva podcasts

One site for all 193 podcast topics (90 Primary, 103 Final, about 47 hours).

- **Home**: dashboard (topics listened, total listens, revisions, listening time), Primary/Final segment tabs, topics grouped by subject with per-topic badges (🎧 listens, 📝 revisions, last date), filters (not started / in progress / listened / listened-not-revised / revised / has notes), continue-listening card, and progress export/import.
- **Topic page**: the podcast as a viva **Q&A transcript on the left**, with live highlighting of the sentence being spoken (click any sentence to seek), and **revision notes on the right**, with download and PDF page view. It also has speed, ±15 s skip, resume, autoplay next, lock-screen controls, practice mode (answers blurred) and search.
- **Tracking**: a *listen* is counted when you reach 90% of a topic having actually played at least 60% of it since the last counted listen. *Revision done* is a button on the notes side, and each press is logged with its date. Everything is stored in your browser (localStorage key `podcast:v1`). Sign in (top right) to sync progress across devices, or use Export/Import on the home page.
- **Accounts**: anyone can create an account; each person's listens, revisions, marks and cards sync to their own row in Supabase. Guest progress can be carried into a new account. Setup: [SETUP-LOGIN.md](SETUP-LOGIN.md).
- **Study tools**: spaced-repetition review reminders (1/3/7/30/60 days, adjusted by your 1–5 confidence rating), flashcards from each topic's key points, viva self-test (hear the question, answer aloud, reveal, self-score), bookmarks/highlights/notes on transcript lines, a Study hub (`study.html`) and an exam countdown with a daily topic target. Press `t` anywhere for the topic drawer.

Audio is streamed from the original repos (`dr-podcast-primary`, `final-frca-player`) on the same GitHub Pages host, so this repo stays small.

## Build

```
python3 tools/build.py          # pages
python3 tools/build.py --pdf    # + pdf/<segment>/<slug>.pdf for every topic with notes (needs pandoc + Chrome)
```

- `data/<segment>/topics.json`, `data/<segment>/segments/*.json`: Whisper transcripts with timings
- `notes/<segment>/<source-slug>.md`: revision notes (gist, classification, derivations, proforma, corrections, rapid recall)
- `tools/recut.py`: sentence timing and examiner-question detection; `tools/corrections.py`: medical-term fixes for Whisper errors
