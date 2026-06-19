import { useMemo, useState } from 'react'
import { AlertTriangle, Flame, Loader2 } from 'lucide-react'
import { brands as demoBrands } from './data/brands'
import { event } from './data/event'
import type { Brand } from './types'
import {
  filterBrands,
  sortBrands,
  timingCount,
  categoriesOf,
  type TabKey,
  type SortKey,
} from './lib/helpers'
import {
  generateShortlist,
  storePassword,
  type SearchParams,
  type Shortlist,
} from './lib/api'
import { Header } from './components/Header'
import { PrototypeBanner } from './components/PrototypeBanner'
import { SearchBar } from './components/SearchBar'
import { AudienceProfile } from './components/AudienceProfile'
import { Toolbar } from './components/Toolbar'
import { BrandCard } from './components/BrandCard'
import { BrandDrawer } from './components/BrandDrawer'
import { Footer } from './components/Footer'

export default function App() {
  const [brands, setBrands] = useState<Brand[]>(demoBrands)
  const [profileName, setProfileName] = useState(event.profileName)
  const [audienceTags, setAudienceTags] = useState<string[]>(event.audienceTags)

  const [tab, setTab] = useState<TabKey>('match')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState<SortKey>('fit')
  const [selected, setSelected] = useState<Brand | null>(null)

  const [loading, setLoading] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const visible = useMemo(
    () => sortBrands(filterBrands(brands, tab, category), sort),
    [brands, tab, category, sort],
  )
  const categories = useMemo(() => categoriesOf(brands), [brands])

  async function handleSearch(params: SearchParams) {
    setLoading(true)
    setNotice(null)
    try {
      let result: Shortlist
      try {
        result = await generateShortlist(params)
      } catch (e) {
        // 401 = password-protected deployment; prompt once and retry.
        if ((e as { status?: number }).status === 401) {
          const pw = window.prompt(
            'Dit prototype is met een wachtwoord beveiligd. Voer het wachtwoord in:',
          )
          if (!pw) throw e
          storePassword(pw)
          result = await generateShortlist(params)
        } else {
          throw e
        }
      }
      setBrands(result.brands)
      setProfileName(result.profileName)
      setAudienceTags(result.audienceTags)
      setCategory('all')
      setTab('match')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Live zoeken is niet beschikbaar.'
      setNotice(`${message} Demo-shortlist blijft zichtbaar.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <PrototypeBanner />
      <div className="mx-auto max-w-6xl px-5 pb-16">
        <Header />

        <h1 className="mb-1.5 text-[22px] font-medium">{event.title}</h1>
        <p className="mb-4 max-w-3xl text-sm leading-relaxed text-fg-muted">{event.subtitle}</p>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && (
          <div className="mt-3 flex items-center gap-2 text-xs text-fg-muted">
            <Loader2 size={13} className="animate-spin" aria-hidden />
            Spike stelt een shortlist samen voor deze locatie…
          </div>
        )}
        {notice && (
          <div className="mt-3 flex items-start gap-2 rounded-md border border-ink-700 bg-ink-850 px-3 py-2 text-xs text-fg-muted">
            <AlertTriangle size={13} className="mt-0.5 shrink-0 text-gold" aria-hidden />
            <span>{notice}</span>
          </div>
        )}

        <AudienceProfile profileName={profileName} tags={audienceTags} />

        <Toolbar
          tab={tab}
          onTab={setTab}
          matchCount={brands.length}
          timingCount={timingCount(brands)}
          category={category}
          onCategory={setCategory}
          categories={categories}
          sort={sort}
          onSort={setSort}
        />

        {tab === 'timing' && (
          <p className="mb-3 flex items-start gap-1.5 text-[13px] leading-relaxed text-fg-muted">
            <Flame size={14} className="mt-0.5 shrink-0 text-gold" aria-hidden />
            Merken die nét een nieuwe markt betreden of net gelanceerd/gefund zijn — vers budget,
            acute behoefte aan lokale awareness, en actief op zoek. Dit is het moment dat benaderen
            wél werkt.
          </p>
        )}

        {visible.length === 0 ? (
          <p className="py-10 text-center text-sm text-fg-muted">Geen merken in deze weergave.</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((b) => (
              <BrandCard key={b.id} brand={b} onOpen={() => setSelected(b)} />
            ))}
          </div>
        )}

        <p className="mt-[18px] text-xs leading-relaxed text-fg-faint">{event.footerNote}</p>

        <Footer />
      </div>

      <BrandDrawer brand={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
