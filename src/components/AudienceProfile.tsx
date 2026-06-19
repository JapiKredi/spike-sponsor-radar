interface Props {
  profileName: string
  tags: string[]
}

export function AudienceProfile({ profileName, tags }: Props) {
  return (
    <section className="my-5 flex flex-wrap items-center gap-4 rounded-xl border border-ink-700/60 bg-ink-850 p-4">
      <div>
        <div className="text-[11px] uppercase tracking-wide text-fg-faint">
          Publieksprofiel van dit event
        </div>
        <div className="mt-0.5 text-sm font-medium">{profileName}</div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-md bg-ink-800 px-2.5 py-1 text-xs text-fg-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </section>
  )
}
