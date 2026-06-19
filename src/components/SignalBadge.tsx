import { Flame, TrendingUp, MapPin, type LucideIcon } from 'lucide-react'
import type { BadgeType } from '../types'
import { BADGE_STYLES } from '../theme'

const BADGE_ICONS: Record<BadgeType, LucideIcon> = {
  timing: Flame,
  growth: TrendingUp,
  settled: MapPin,
}

interface Props {
  type: BadgeType
  label: string
}

export function SignalBadge({ type, label }: Props) {
  const Icon = BADGE_ICONS[type]
  const style = BADGE_STYLES[type]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium"
      style={{ backgroundColor: style.bg, color: style.fg }}
    >
      <Icon size={12} strokeWidth={2} aria-hidden />
      {label}
    </span>
  )
}
