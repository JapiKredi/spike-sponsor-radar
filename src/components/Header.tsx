import { Zap } from 'lucide-react'
import { event } from '../data/event'

export function Header() {
  return (
    <header className="flex items-center justify-between py-4">
      <div className="flex items-center gap-2">
        <Zap size={20} className="text-gold" fill="currentColor" aria-hidden />
        <span className="font-medium">{event.brand}</span>
        <span className="text-sm text-fg-faint">· {event.product}</span>
      </div>
      <span className="text-xs text-fg-muted">{event.org}</span>
    </header>
  )
}
