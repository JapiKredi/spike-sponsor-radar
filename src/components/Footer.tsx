import { Zap } from 'lucide-react'
import { event } from '../data/event'

export function Footer() {
  return (
    <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-ink-700 pt-3 text-[11px] text-fg-faint">
      <span className="inline-flex items-center gap-1.5">
        <Zap size={12} className="text-gold" fill="currentColor" aria-hidden />
        {event.brand} · sponsor intelligence · {event.version}
      </span>
      <span>
        Drie lagen: <span className="text-gold">{event.layers}</span>
      </span>
    </footer>
  )
}
