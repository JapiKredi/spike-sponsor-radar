# Spike — Sponsor Radar

A sponsor-intelligence dashboard for live-event organizers, recreated as a runnable
app. Enter a city, country, and date, and Claude generates a ranked shortlist of
brands likely to sponsor your event — each with a fit-score, timing signals, and the
warmest intro route to the decision-maker.

A faithful clone of the [spike.nooteboom.nu](https://spike.nooteboom.nu) prototype
(dark + gold theme, Dutch copy), upgraded with **live AI search**: the search box
actually responds to whatever you type.

> All brands, scores, signals, and contacts are **illustrative demo data** — plausible,
> AI-generated, and not verified against real-world sources.

## Stack

- **Frontend:** Vite + React 18 + TypeScript + Tailwind CSS
- **Backend:** a small Express server that calls the Anthropic API (Claude) with
  structured outputs to generate each shortlist
- **No database** — the bundled demo data lives in [`src/data/`](src/data/)

## Quick start

```bash
npm install
cp .env.example .env      # then add your ANTHROPIC_API_KEY
npm run dev               # web on http://localhost:5173, API on :8787
```

Open http://localhost:5173 and type a city → "Zoek sponsoren".

**No API key?** The app still runs and shows the bundled demo shortlist — the search
button just reports that live search is disabled. Add a key to `.env` (get one at
[console.anthropic.com](https://console.anthropic.com/)) and restart to enable it.

`npm run dev` runs the Vite dev server and the API together; Vite proxies `/api` to
the Express backend, which holds your key (it is never exposed to the browser).

## How it works

- The browser posts the city/country/date to `/api/generate`.
- The Express server ([`server/index.js`](server/index.js)) calls Claude with a JSON
  schema (structured outputs), so the model returns a schema-valid shortlist of 8
  brands plus a tailored audience profile.
- The server fills in deterministic bits (avatar colors, ids), and the React UI
  renders it — identical components to the demo view.

Default model is `claude-opus-4-8` (highest quality, ~15–40s per search). For a faster,
cheaper shortlist set `SPIKE_MODEL=claude-haiku-4-5` in `.env`.

## Editing the demo data

The fallback shortlist and copy are plain data files — no React needed:

- [`src/data/brands.ts`](src/data/brands.ts) — the 8 demo brands (card + drawer detail)
- [`src/data/event.ts`](src/data/event.ts) — title, audience tags, quick-select events

## Production

```bash
npm run build      # outputs static assets to dist/
npm start          # Express serves dist/ AND /api on http://localhost:8787
```

Because live search needs the backend, deploy to any Node host (Render, Railway,
Fly.io, a VPS): build, then run `npm start` with `ANTHROPIC_API_KEY` set in the host's
environment.

### Static demo on GitHub Pages

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publishes the frontend
to GitHub Pages on every push to `main`. Pages is static-only, so **live AI search is
disabled there** — the dashboard shows the bundled demo shortlist and the search box
reports that the backend isn't available. Enable it under repo **Settings → Pages →
Source: GitHub Actions**.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server + API (hot reload) |
| `npm run build` | Type-check + build static assets to `dist/` |
| `npm start` | Production server (serves `dist/` + `/api`) |
| `npm test` | Run the unit tests (filter/sort/color helpers) |

## Tests

```bash
npm test
```

Covers the pure logic in [`src/lib/helpers.ts`](src/lib/helpers.ts) — tab/category
filtering, sorting, counts, and the metric color threshold.
