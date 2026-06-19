import { AlertTriangle } from 'lucide-react'
import { event } from '../data/event'

export function PrototypeBanner() {
  return (
    <div className="w-full border-b border-ink-700 bg-ink-900">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-5 py-2 text-[12px] text-fg-muted">
        <AlertTriangle size={14} className="shrink-0 text-gold" aria-hidden />
        <span>{event.prototypeNotice}</span>
      </div>
    </div>
  )
}
