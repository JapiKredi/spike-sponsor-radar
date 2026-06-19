import { metricColor, COLORS } from '../theme'

interface Props {
  label: string
  value: number
  /** Tailwind width class for the label column (drawer uses a wider one). */
  labelWidth?: string
}

/** Labelled 0-100 progress bar. Green at/above the threshold, amber below. */
export function MetricBar({ label, value, labelWidth = 'w-28' }: Props) {
  return (
    <div className="mt-2 flex items-center gap-3">
      <span className={`${labelWidth} shrink-0 text-[11px] text-fg-muted`}>
        {label}
      </span>
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full"
        style={{ backgroundColor: COLORS.track }}
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${value}%`, backgroundColor: metricColor(value) }}
        />
      </div>
      <span className="w-6 text-right text-xs font-medium tabular-nums">
        {value}
      </span>
    </div>
  )
}
