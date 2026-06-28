# RDR2 Horse Database

Interactive horse stat browser for Red Dead Redemption 2 — all 19 breeds, 60+ coats, with filtering, sorting, tier display, and a speed vs. health scatter chart.

## Features

- All 60+ horse coats with individual stats
- Filter by type (Race / War / Work / Draft / Superior / Riding)
- Filter by specific breed
- Sort by tier, speed, health, stamina, acceleration, total stats, or combat suitability
- Combat suitability rating based on breed temperament
- Bravery mechanic explanation (universal stat, scales with bonding)
- Best coat per breed highlighted
- Speed vs. Health scatter chart for all coats
- Horse images loaded from RDR2 Wiki (requires internet connection)
- Dark/light mode via system preference

## How to run

No build step needed — it's plain HTML, CSS, and JS.

**Option 1 — Just open the file:**
Double-click `index.html` in your file manager.
Note: images may be blocked by CORS when opened as a local file (`file://`).

**Option 2 — Local server (recommended, fixes image loading):**

Using Python (built into macOS/Linux, available on Windows):
```bash
cd rdr2-horses
python3 -m http.server 8080
```
Then open http://localhost:8080 in your browser.

Using Node.js:
```bash
npx serve .
```
Then open the URL it prints.

Using VS Code:
Install the "Live Server" extension, right-click `index.html` → "Open with Live Server".

## Files

```
rdr2-horses/
├── index.html   — page structure
├── style.css    — all styles (dark + light mode)
├── data.js      — all 60+ horse records + image URL helper
├── app.js       — rendering, filtering, sorting, chart logic
└── README.md    — this file
```

## Images

Horse images are fetched at runtime from the RDR2 Fandom Wiki
(`reddead.fandom.com`). If a coat image isn't found, the card shows a
fallback horse emoji. An internet connection is required for images to load.

## Notes

- Stats reflect base values at bonding level 1 (before bonding bonuses)
- Max bonding (level 4) adds +3 to health, stamina, and bravery for any horse
- Bravery is equal across all breeds at the same bonding level
- Combat suitability reflects natural temperament, not a numbered stat
- ★ marks the highest total-stat coat within each breed
