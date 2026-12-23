# Japan trip planner and web page

A phone-first trip companion for two travellers flying Vancouver → Tokyo, **Sun 21 Feb – Mon 1 Mar 2027**: Tokyo, Kyoto and Osaka, with a Mount Fuji day.

The page is live as a private Claude artifact: https://claude.ai/artifact/KfUjeXXYaEZKFnKY9WFysx

## What the page does

- **Today**: countdown before the trip; during it, what's on now and next.
- **Days**: one timeline per day with photos, Map and Go links, a rain plan, swaps (Himeji, Mount Fuji) and flexible food picks (spicy, treat, cheap eat, konbini).
- **Book**: bookings ordered by when they open, in Vancouver time, with deadlines.
- **Money**: expected total against the CA$6,500 cap, plus a spending log.
- **Guide** and **SOS**: short guide, emergency numbers and full-screen Japanese phrase cards.

Inside the artifact, ticks, bookings, spending and swaps are saved to the artifact's shared database, so both phones see the same data. Opened anywhere else, the page saves to the browser's localStorage only.

## Layout

| Path | What it is |
| --- | --- |
| `site/` | The page: `index.html`, `styles.css`, `app.js` (views, storage, budget maths) |
| `site/data.js` | The plan itself: days, stops, food, bookings, budget rows, guide, SOS, phrases. Edit this to change the trip. |
| `site/photos.js`, `site/photos.json`, `site/img/` | Place photos (WebP) and where each came from |
| `research/` | Research notes with sources and dates: flights, hotels, trains, cards, cash and phone, entry and SOS, food, spicy restaurants |
| `tools/verify.js` | Checks weekdays, stop overlaps, opening hours against the schedule, photos, and budget totals |
| `tools/phone-test.js`, `tools/screenshots.js` | Playwright checks at phone width (390 px) |
| `tools/photos.py`, `tools/places*.json` | Downloads place photos from Wikipedia / Wikimedia Commons |

## Run it locally

```bash
cd site && python3 -m http.server 8765
```

Then open http://127.0.0.1:8765/ in a browser.

## Check it

```bash
node tools/verify.js
```

```bash
node tools/phone-test.js
```

`phone-test.js` and `screenshots.js` need Playwright and the local server above. They write screenshots to `shots/`, which is not committed. Set `BASE` to test another address and `SHOTS` to save elsewhere.

## Notes

- Prices and rules were checked on 23 Dec 2026 and are marked confirmed or estimated in the page; recheck before paying.
- Exchange rate used: CA$1 = ¥112.61.
- Photos are by Wikimedia Commons contributors; `site/photos.json` lists the source file for each.
- Nothing in this repository books or pays for anything.
