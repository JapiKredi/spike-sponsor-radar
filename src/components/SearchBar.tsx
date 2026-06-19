import { useState } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { event } from '../data/event'
import type { SearchParams } from '../lib/api'

interface Props {
  onSearch: (params: SearchParams) => void
  loading: boolean
}

function Field({
  label,
  type = 'text',
  value,
  onChange,
}: {
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <label className="text-xs text-fg-muted">
      {label}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 h-9 w-full rounded-md border border-ink-700 bg-ink-850 px-3 text-sm text-fg outline-none focus:border-ink-600"
      />
    </label>
  )
}

export function SearchBar({ onSearch, loading }: Props) {
  const [city, setCity] = useState(event.search.city)
  const [country, setCountry] = useState(event.search.country)
  const [date, setDate] = useState(event.search.date)

  const submit = () => {
    if (city.trim() && !loading) onSearch({ city: city.trim(), country: country.trim(), date })
  }

  return (
    <section>
      <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <Field label="Stad" value={city} onChange={setCity} />
        <Field label="Land" value={country} onChange={setCountry} />
        <Field label="Datum event" type="date" value={date} onChange={setDate} />
        <button
          onClick={submit}
          disabled={loading || !city.trim()}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium text-gold-dark disabled:opacity-60"
          style={{ backgroundColor: '#cda24a' }}
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" aria-hidden />
          ) : (
            <Search size={15} aria-hidden />
          )}
          {loading ? 'Zoeken…' : 'Zoek sponsoren'}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-fg-faint">Snelkeuze events:</span>
        {event.quickEvents.map((e) => (
          <button
            key={e}
            disabled={loading}
            onClick={() => {
              const c = e.split('·')[0].trim()
              setCity(c)
              if (!loading) onSearch({ city: c, country: country.trim(), date })
            }}
            className="rounded-md border border-ink-700 bg-ink-800 px-3 py-1.5 text-xs hover:bg-ink-750 disabled:opacity-60"
          >
            {e}
          </button>
        ))}
      </div>
    </section>
  )
}
