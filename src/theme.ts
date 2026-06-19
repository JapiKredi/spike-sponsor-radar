import type { BadgeType } from './types'

// Score / metric threshold: at or above => green, below => amber.
export const GOOD_THRESHOLD = 80

export const COLORS = {
  green: '#4ea878',
  amber: '#d79a3f',
  track: '#26262b',
}

/** Returns the metric/score colour for a 0-100 value. */
export function metricColor(value: number): string {
  return value >= GOOD_THRESHOLD ? COLORS.green : COLORS.amber
}

export const BADGE_STYLES: Record<BadgeType, { bg: string; fg: string }> = {
  timing: { bg: '#2c1c12', fg: '#e0944f' },
  growth: { bg: '#14241b', fg: '#69c194' },
  settled: { bg: '#201f1d', fg: '#a8a79f' },
}
