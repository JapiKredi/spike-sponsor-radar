import {
  Mail,
  Megaphone,
  Shield,
  TrendingUp,
  Store,
  Building2,
  Truck,
  type LucideIcon,
} from 'lucide-react'
import type { IconKey } from '../types'

export const SIGNAL_ICONS: Record<IconKey, LucideIcon> = {
  mail: Mail,
  megaphone: Megaphone,
  shield: Shield,
  'trending-up': TrendingUp,
  store: Store,
  building: Building2,
  truck: Truck,
}
