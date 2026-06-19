import { Route } from 'lucide-react'
import type { Brand } from '../types'
import { Avatar } from './Avatar'
import { ScoreRing } from './ScoreRing'
import { SignalBadge } from './SignalBadge'
import { MetricBar } from './MetricBar'
import { RouteDots } from './RouteDots'

interface Props {
  brand: Brand
  onOpen: () => void
}

export function BrandCard({ brand, onOpen }: Props) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      className="cursor-pointer rounded-xl border border-ink-700 bg-ink-850 p-3.5 transition-colors hover:border-ink-600 focus:border-gold/60 focus:outline-none"
    >
      <div className="mb-2.5 flex items-start gap-2.5">
        <Avatar initials={brand.initials} bg={brand.avatarBg} fg={brand.avatarFg} />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium leading-tight">{brand.name}</div>
          <div className="text-xs text-fg-muted">{brand.category}</div>
        </div>
        <ScoreRing score={brand.score} />
      </div>

      <div className="mb-2">
        <SignalBadge type={brand.badgeType} label={brand.badge} />
      </div>

      <MetricBar label="Publieksoverlap" value={brand.audienceOverlap} />
      <MetricBar label="Categorie-fit" value={brand.categoryFit} />
      <MetricBar label="Geografie / intrede" value={brand.geography} />

      <div className="mt-3 flex items-center justify-between border-t border-ink-700 pt-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs text-fg-muted">
          <Route size={13} aria-hidden />
          {brand.routeLabel}
        </span>
        <RouteDots strength={brand.routeStrength} />
      </div>
    </div>
  )
}
