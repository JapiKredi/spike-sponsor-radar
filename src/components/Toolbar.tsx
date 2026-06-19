import { Target, Flame } from 'lucide-react'
import type { TabKey, SortKey } from '../lib/helpers'

interface Props {
  tab: TabKey
  onTab: (t: TabKey) => void
  matchCount: number
  timingCount: number
  category: string
  onCategory: (c: string) => void
  categories: string[]
  sort: SortKey
  onSort: (s: SortKey) => void
}

function Tab({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
  count: number
}) {
  return (
    <button
      onClick={onClick}
      className={
        'inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[13px] transition-colors ' +
        (active
          ? 'bg-gold text-gold-dark'
          : 'border border-ink-700 text-fg-muted hover:bg-ink-800')
      }
    >
      {icon}
      {label}
      <span
        className={
          'rounded-full px-1.5 text-[11px] ' +
          (active ? 'bg-black/15' : 'bg-ink-700 text-fg-muted')
        }
      >
        {count}
      </span>
    </button>
  )
}

const selectClass =
  'h-8 rounded-md border border-ink-700 bg-ink-800 px-2 text-xs text-fg outline-none hover:border-ink-600'

export function Toolbar({
  tab,
  onTab,
  matchCount,
  timingCount,
  category,
  onCategory,
  categories,
  sort,
  onSort,
}: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-2">
        <Tab
          active={tab === 'match'}
          onClick={() => onTab('match')}
          icon={<Target size={14} aria-hidden />}
          label="Merken-match"
          count={matchCount}
        />
        <Tab
          active={tab === 'timing'}
          onClick={() => onTab('timing')}
          icon={<Flame size={14} aria-hidden />}
          label="Timing-radar"
          count={timingCount}
        />
      </div>
      <div className="flex gap-2">
        <select
          aria-label="Filter op categorie"
          className={selectClass}
          value={category}
          onChange={(e) => onCategory(e.target.value)}
        >
          <option value="all">Alle categorieën</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          aria-label="Sorteren"
          className={selectClass}
          value={sort}
          onChange={(e) => onSort(e.target.value as SortKey)}
        >
          <option value="fit">Sorteer: fit-score</option>
          <option value="timing">Sorteer: timing (warmst eerst)</option>
        </select>
      </div>
    </div>
  )
}
