import 'dotenv/config'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Anthropic from '@anthropic-ai/sdk'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST = path.join(ROOT, 'dist')

const PORT = process.env.PORT || 8787
// Default model per Anthropic's guidance. Override with SPIKE_MODEL — e.g.
// `claude-haiku-4-5` for a faster / cheaper (less detailed) shortlist.
const MODEL = process.env.SPIKE_MODEL || 'claude-opus-4-8'
// Optional shared password. If set, /api/generate requires a matching
// "x-spike-password" header — protects your API credits on a public URL.
// Leave unset for an open (no-password) deployment.
const PASSWORD = process.env.SPIKE_PASSWORD || ''

// ---------------------------------------------------------------------------
// Structured-output JSON schema (one shortlist = profile + 8 brands).
// Mirrors the Brand type in src/types.ts minus the avatar colours + id, which
// the server fills in deterministically after generation.
// ---------------------------------------------------------------------------
const ICONS = ['mail', 'megaphone', 'shield', 'trending-up', 'store', 'building', 'truck']

const brandSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    name: { type: 'string' },
    initials: { type: 'string' },
    category: { type: 'string' },
    score: { type: 'integer' },
    badgeType: { type: 'string', enum: ['timing', 'growth', 'settled'] },
    badge: { type: 'string' },
    audienceOverlap: { type: 'integer' },
    categoryFit: { type: 'integer' },
    geography: { type: 'integer' },
    routeLabel: { type: 'string' },
    routeStrength: { type: 'integer' },
    why: { type: 'string' },
    dimensions: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: { label: { type: 'string' }, value: { type: 'integer' } },
        required: ['label', 'value'],
      },
    },
    signals: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          icon: { type: 'string', enum: ICONS },
          text: { type: 'string' },
        },
        required: ['icon', 'text'],
      },
    },
    you: {
      type: 'object',
      additionalProperties: false,
      properties: { name: { type: 'string' }, role: { type: 'string' } },
      required: ['name', 'role'],
    },
    connector: {
      type: 'object',
      additionalProperties: false,
      properties: {
        name: { type: 'string' },
        role: { type: 'string' },
        strength: { type: 'integer' },
      },
      required: ['name', 'role', 'strength'],
    },
    target: {
      type: 'object',
      additionalProperties: false,
      properties: { name: { type: 'string' }, role: { type: 'string' } },
      required: ['name', 'role'],
    },
    intro: { type: 'string' },
    argument: { type: 'string' },
    buyingCenter: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          role: { type: 'string' },
          dept: { type: 'string' },
          primary: { type: 'boolean' },
        },
        required: ['role', 'dept'],
      },
    },
    events: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: { name: { type: 'string' }, date: { type: 'string' } },
        required: ['name', 'date'],
      },
    },
  },
  required: [
    'name', 'initials', 'category', 'score', 'badgeType', 'badge',
    'audienceOverlap', 'categoryFit', 'geography', 'routeLabel', 'routeStrength',
    'why', 'dimensions', 'signals', 'you', 'connector', 'target', 'intro',
    'argument', 'buyingCenter', 'events',
  ],
}

const SHORTLIST_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    profileName: { type: 'string' },
    audienceTags: { type: 'array', items: { type: 'string' } },
    brands: { type: 'array', items: brandSchema },
  },
  required: ['profileName', 'audienceTags', 'brands'],
}

const SYSTEM_PROMPT = `Je bent de matching-engine van "Spike — Sponsor Radar", een sponsor-intelligence tool voor live events. De gebruiker is Wilco Nijland, CEO van Sportworx, die sponsoren zoekt voor zijn event.

Je genereert een GERANKTE SHORTLIST van precies 8 merken die het opgegeven event zouden willen sponsoren. Alles is illustratieve demo-data (plausibel, niet geverifieerd) — net als het echte Spike-prototype.

Schrijf ALLE tekst in het Nederlands.

Het product werkt in drie lagen:
1. Merken-match — fit-score per merk
2. Timing-radar — merken die NÉT budget hebben (net een nieuwe markt betreden, net gelanceerd of net gefund)
3. Warme route — de warmste introductie-route naar de juiste beslisser

Regels per merk:
- score, audienceOverlap, categoryFit, geography: gehele getallen 0-100. ≥80 = sterk.
- badgeType:
  - "timing" → merk dat NÉT de markt betreedt / net gelanceerd / net gefund is (acuut, vers budget). Geef MINSTENS 4 merken badgeType "timing" zodat de timing-radar gevuld is.
  - "growth" → gevestigd merk dat hard groeit / uitbreidt.
  - "settled" → gevestigd, stabiel merk.
- badge: korte Nederlandse signaal-tekst passend bij badgeType (bv. "Betreedt NL-markt · ~2 mnd geleden", "Sterke groei · adspend +40%", "Gevestigd, internationaal").
- routeLabel: "Warme route gevonden" (sterke route) of "Warme route — via event" (zwakke route). routeStrength: 1 (zwak/via event) tot 3 (sterke warme intro).
- why: 1-2 zinnen waarom dit merk past bij dit event.
- dimensions: exact deze 6 labels met waarden 0-100: "Publieksoverlap", "Merkwaarden-fit", "Categorie-fit", "Marketingdoel", "Geografie / intrede", "Budget & historie".
- signals: 3 timing-signalen. Gebruik realistische bronnen: vacatures (bv. 'Country Manager'-vacature), eerste lokale ad-campagnes (DSA ad library), merkdepots (EUIPO/USPTO), entiteit-registratie (KvK/Companies House), funding-rondes. icon kiezen uit: mail (vacature), megaphone (ad-campagne), shield (entiteit/merkdepot), trending-up (groei/funding), store (retail), building (gevestigd), truck (distributie).
- warme route: "you" is ALTIJD { name: "Wilco Nijland", role: "CEO · Sportworx" }. "connector" is een plausibele wederzijdse connectie (naam + rol + strength 1-3). "target" is de beslisser bij het merk (rol + merknaam). Bij een zwakke route (routeStrength 1) mag connector.name "—" zijn met rol "Geen directe connectie — benader via event".
- intro: een concept-introductiebericht (2-4 zinnen) dat de connector kan doorsturen.
- argument: één overtuigend openingsargument gericht op het DOEL van het merk (niet op het logo), 1-2 zinnen.
- buyingCenter: 2-3 rollen met afdeling; markeer de primaire beslisser met primary: true.
- events: 2 relevante events op het marketing/sport-circuit waar je deze mensen kunt ontmoeten, met datum.

Stem alles af op de opgegeven stad, land en datum: kies een plausibel vlaggenschip-event voor die stad, een passend publieksprofiel, en merken die logischerwijs die markt/dat publiek targeten. profileName: "<plausibel event> · <stad> <jaar>". audienceTags: ~7 korte Nederlandse tags die het publiek beschrijven.

Rangschik brands van hoogste naar laagste fit-score.`

const anthropic = new Anthropic()

const app = express()
app.use(express.json())

// Avatar colours assigned by rank (cycled). [background, foreground].
const PALETTE = [
  ['#3a9d6b', '#f3fbf6'], ['#d8643f', '#fff5f0'], ['#8479d6', '#f5f4ff'],
  ['#36a98c', '#f0fbf7'], ['#7e84df', '#f4f5ff'], ['#d98a3f', '#fff6ec'],
  ['#cda24a', '#1a1505'], ['#caa64f', '#1a1505'], ['#5aa9d6', '#08151d'],
  ['#c77fae', '#1c0f16'],
]

const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'merk'
const clamp = (n) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)))

app.post('/api/generate', async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({
      error: 'no_api_key',
      message:
        'Live AI-zoeken is uitgeschakeld: stel ANTHROPIC_API_KEY in (.env) en herstart de server. De demo-data blijft zichtbaar.',
    })
  }

  if (PASSWORD && req.get('x-spike-password') !== PASSWORD) {
    return res.status(401).json({
      error: 'unauthorized',
      message: 'Voer het juiste wachtwoord in om sponsoren te zoeken.',
    })
  }

  const city = String(req.body?.city || '').trim()
  const country = String(req.body?.country || '').trim()
  const date = String(req.body?.date || '').trim()
  if (!city) {
    return res.status(400).json({ error: 'bad_request', message: 'Vul een stad in.' })
  }

  const userPrompt = `Event-locatie: ${city}${country ? `, ${country}` : ''}.${
    date ? ` Datum van het event: ${date}.` : ''
  } Genereer de shortlist van 8 sponsormerken voor dit event.`

  try {
    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 8000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }],
      output_config: {
        format: { type: 'json_schema', schema: SHORTLIST_SCHEMA },
      },
    })

    if (response.stop_reason === 'refusal') {
      return res.status(502).json({ error: 'refusal', message: 'Het model weigerde dit verzoek.' })
    }
    const textBlock = response.content.find((b) => b.type === 'text')
    if (!textBlock) {
      return res.status(502).json({ error: 'empty', message: 'Geen resultaat ontvangen van het model.' })
    }

    const data = JSON.parse(textBlock.text)
    const brands = (data.brands || []).map((b, i) => {
      const [bg, fg] = PALETTE[i % PALETTE.length]
      return {
        ...b,
        id: `${slugify(b.name)}-${i}`,
        score: clamp(b.score),
        audienceOverlap: clamp(b.audienceOverlap),
        categoryFit: clamp(b.categoryFit),
        geography: clamp(b.geography),
        routeStrength: Math.max(1, Math.min(3, Math.round(Number(b.routeStrength) || 1))),
        initials: String(b.initials || b.name || '?').slice(0, 2).toUpperCase(),
        dimensions: (b.dimensions || []).map((d) => ({ ...d, value: clamp(d.value) })),
        avatarBg: bg,
        avatarFg: fg,
      }
    })

    res.json({
      profileName: data.profileName || `${city} Sponsor Event`,
      audienceTags: Array.isArray(data.audienceTags) ? data.audienceTags : [],
      brands,
    })
  } catch (err) {
    const status = err?.status || 500
    console.error('[generate] error:', err?.message || err)
    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: 'generation_failed',
      message: 'Genereren van de shortlist is mislukt. Probeer het opnieuw.',
    })
  }
})

// Serve the built SPA in production (after `npm run build`).
// Regex fallback (Express 5 dropped string "*" wildcards): any non-/api path.
if (fs.existsSync(path.join(DIST, 'index.html'))) {
  app.use(express.static(DIST))
  app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(path.join(DIST, 'index.html')))
}

app.listen(PORT, () => {
  console.log(`Spike API on http://localhost:${PORT}  (model: ${MODEL})`)
  if (!process.env.ANTHROPIC_API_KEY) {
    console.log('⚠  ANTHROPIC_API_KEY not set — live search disabled, demo data only.')
  }
})
