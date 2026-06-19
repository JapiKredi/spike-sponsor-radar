import { metricColor, COLORS } from '../theme'

interface Props {
  score: number
  size?: number
}

/** Circular fit-score gauge. Green at/above the threshold, amber below. */
export function ScoreRing({ score, size = 46 }: Props) {
  const stroke = 4
  const r = size / 2 - stroke
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - score / 100)

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="shrink-0"
      role="img"
      aria-label={`Fit-score ${score} van 100`}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={COLORS.track}
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={metricColor(score)}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#e9e8e4"
        fontSize={size > 60 ? 18 : 14}
        fontWeight={500}
      >
        {score}
      </text>
    </svg>
  )
}
