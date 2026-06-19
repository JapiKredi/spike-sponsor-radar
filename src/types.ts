export type BadgeType = 'timing' | 'growth' | 'settled'

export type IconKey =
  | 'mail'
  | 'megaphone'
  | 'shield'
  | 'trending-up'
  | 'store'
  | 'building'
  | 'truck'

export interface Dimension {
  label: string
  value: number
}

export interface Signal {
  icon: IconKey
  text: string
}

export interface RouteNode {
  name: string
  role: string
}

export interface Connector extends RouteNode {
  /** Connection strength, 1 (weak) - 3 (strong). */
  strength: number
}

export interface BuyingRole {
  role: string
  dept: string
  primary?: boolean
}

export interface EventItem {
  name: string
  date: string
}

export interface Brand {
  id: string
  name: string
  initials: string
  category: string
  /** Overall fit-score, 0-100. */
  score: number
  badgeType: BadgeType
  badge: string
  /** Card metric: audience overlap, 0-100. */
  audienceOverlap: number
  /** Card metric: category fit, 0-100. */
  categoryFit: number
  /** Card metric: geography / market entry, 0-100. */
  geography: number
  routeLabel: string
  /** Warm-route strength, 1 (via event) - 3 (warm intro found). */
  routeStrength: number
  avatarBg: string
  avatarFg: string
  // --- detail drawer ---
  why: string
  dimensions: Dimension[]
  signals: Signal[]
  you: RouteNode
  connector: Connector
  target: RouteNode
  intro: string
  argument: string
  buyingCenter: BuyingRole[]
  events: EventItem[]
}
