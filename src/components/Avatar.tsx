interface Props {
  initials: string
  bg: string
  fg: string
  size?: number
}

export function Avatar({ initials, bg, fg, size = 38 }: Props) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg font-medium"
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        color: fg,
        fontSize: size > 40 ? 15 : 13,
      }}
      aria-hidden
    >
      {initials}
    </div>
  )
}
