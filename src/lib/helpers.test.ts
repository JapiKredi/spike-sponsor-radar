import { describe, it, expect } from 'vitest'
import { brands } from '../data/brands'
import {
  filterBrands,
  sortBrands,
  timingCount,
  categoriesOf,
} from './helpers'
import { metricColor, COLORS } from '../theme'

describe('filterBrands', () => {
  it('returns all 8 brands on the match tab, no category filter', () => {
    expect(filterBrands(brands, 'match', 'all')).toHaveLength(8)
  })

  it('returns only timing brands on the timing tab', () => {
    const result = filterBrands(brands, 'timing', 'all')
    expect(result).toHaveLength(4)
    expect(result.every((b) => b.badgeType === 'timing')).toBe(true)
  })

  it('filters by category', () => {
    const result = filterBrands(brands, 'match', 'Suncare')
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Sun Bum')
  })
})

describe('sortBrands', () => {
  it('sorts by fit-score descending', () => {
    const result = sortBrands(filterBrands(brands, 'match', 'all'), 'fit')
    const scores = result.map((b) => b.score)
    expect(scores).toEqual([...scores].sort((a, b) => b - a))
    expect(result[0].name).toBe('Alani Nu')
  })

  it('puts a timing brand first when sorting by timing', () => {
    const result = sortBrands(filterBrands(brands, 'match', 'all'), 'timing')
    expect(result[0].badgeType).toBe('timing')
  })

  it('does not mutate the input array', () => {
    const input = filterBrands(brands, 'match', 'all')
    const snapshot = input.map((b) => b.id)
    sortBrands(input, 'fit')
    expect(input.map((b) => b.id)).toEqual(snapshot)
  })
})

describe('counts', () => {
  it('counts 4 timing brands', () => {
    expect(timingCount(brands)).toBe(4)
  })

  it('lists 8 unique categories', () => {
    expect(categoriesOf(brands)).toHaveLength(8)
  })
})

describe('metricColor', () => {
  it('is green at or above 80, amber below', () => {
    expect(metricColor(80)).toBe(COLORS.green)
    expect(metricColor(97)).toBe(COLORS.green)
    expect(metricColor(79)).toBe(COLORS.amber)
  })
})
