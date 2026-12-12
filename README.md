# TrailKit — Plan a Hill Trek, Come Back Before Dark

Most trek trouble is not fitness — it is a late start, too little water,
and no turnaround time. TrailKit helps you pick a South India hill, work
out your pace, water and finish time honestly, pack the right things, and
log the summit afterwards. No signup, no backend: everything lives in
your browser's localStorage.

**Live:** https://abhiramunni.github.io/trailkit/

## What it does

- **Pick your hill** — eight well-loved South India treks (Kodachadri,
  Kudremukh, Kumara Parvatha, Savandurga, Skandagiri, Mullayanagiri,
  Chembra Peak, Meesapulimala) with round-trip distance, climb,
  difficulty, best season and permit notes. Filter by difficulty, tap to
  plan.
- **Day plan, in plain words** — group size, honest walking pace and
  start time in; moving time (walking + climbing), total time with
  breaks, finish time, and water per person and for the group out. Any
  plan that ends after 6:30 PM is flagged plainly as too late, with an
  elevation sketch of the climb.
- **Pack checklist** — 18 essentials across Wear / Carry / Safety / Food,
  tick-off with progress, plus your own custom items.
- **Trail sense quiz** — six small decisions (turnaround time, water,
  leeches, lost trail, a dizzy friend, telling someone) with explanations
  and a saved best score.
- **Summit log** — finished treks with date, distance and a one-line
  memory; total kilometres in the stat strip.
- **Six plain-language guides** — permits, the turnaround rule, water
  maths, monsoon leeches, group pacing, leave-no-trace.
- **Copy your plan** as text to send to a friend, reset the plan, or
  erase all data in two taps.

## Design

Warm editorial palette — ivory paper, espresso ink, bronze, amber and
terracotta. Fraunces + Inter + JetBrains Mono. Cinematic intro with
tap-to-skip (quick on return visits), a three-step onboarding tour,
AI-generated photography with slow Ken Burns drift, a sticky top masthead
with a snap-scroll trek rail and an elevation-profile centrepiece, and
plain-language helpers on every screen.

## Run it

Open `index.html` in any modern browser, or visit the live link above.
Everything is one self-contained HTML file plus two photos; there is
nothing to install and no account to create.

## Privacy

All data (selected trek, group, pace, start time, packed items, custom
items, quiz best score, summit log) is stored in your browser's
localStorage on your device only. Nothing is sent anywhere. Use
"Erase my data" in the footer to remove it.

## Note

TrailKit is a planning helper, not a guide service. Distances and climb
are the usual round-trip figures and the elevation sketch is
illustrative. Trail conditions, permits and weather change — check the
local forest department, carry a torch, and tell someone your plan
before you start.

## License

MIT — see `LICENSE`.
