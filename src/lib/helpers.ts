import type { Brand } from '../types'

export type TabKey = 'match' | 'timing'
export type SortKey = 'fit' | 'timing'

export const isTiming = (b: Brand): boolean => b.badgeType === 'timing'

/** Unique category list, in first-seen order. */
export function categoriesOf(brands: Brand[]): string[] {
  return [...new Set(brands.map((b) => b.category))]
}

/** How many brands qualify for the timing-radar. */
export const timingCount = (brands: Brand[]): number =>
  brands.filter(isTiming).length

/** Apply the active tab + category filter (non-mutating). */
export function filterBrands(
  brands: Brand[],
  tab: TabKey,
  category: string,
): Brand[] {
  return brands
    .filter((b) => tab === 'match' || isTiming(b))
    .filter((b) => category === 'all' || b.category === category)
}

/** Sort by fit-score, or timing-first then fit-score (non-mutating). */
export function sortBrands(brands: Brand[], sort: SortKey): Brand[] {
  const copy = [...brands]
  if (sort === 'fit') {
    copy.sort((a, b) => b.score - a.score)
  } else {
    copy.sort(
      (a, b) => Number(isTiming(b)) - Number(isTiming(a)) || b.score - a.score,
    )
  }
  return copy
}
