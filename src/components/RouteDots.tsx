import { COLORS } from '../theme'

/** Three dots showing connection strength (1-3). */
export function RouteDots({ strength }: { strength: number }) {
  return (
    <span className="inline-flex gap-1" aria-label={`Connectiesterkte ${strength} van 3`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: i < strength ? COLORS.green : '#3a3a40' }}
        />
      ))}
    </span>
  )
}
