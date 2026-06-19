import { useEffect, useState } from 'react'
import {
  X,
  ArrowRight,
  Flame,
  Route,
  Mail,
  Copy,
  Check,
  Users,
  User,
  Calendar,
  CalendarDays,
} from 'lucide-react'
import type { Brand } from '../types'
import { Avatar } from './Avatar'
import { ScoreRing } from './ScoreRing'
import { SignalBadge } from './SignalBadge'
import { MetricBar } from './MetricBar'
import { RouteDots } from './RouteDots'
import { SIGNAL_ICONS } from '../lib/icons'

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 mt-5 flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-fg-faint">
      {children}
    </div>
  )
}

function RouteNodeBox({
  kind,
  name,
  role,
  accent,
  dots,
}: {
  kind: string
  name: string
  role: string
  accent: string
  dots?: number
}) {
  return (
    <div className="rounded-md border border-ink-700 bg-ink-850 p-2.5">
      <div
        className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide"
        style={{ color: accent }}
      >
        {kind}
        {dots !== undefined && <RouteDots strength={dots} />}
      </div>
      <div className="mt-1 text-[13px] font-medium">{name}</div>
      <div className="text-[11px] text-fg-muted">{role}</div>
    </div>
  )
}

function Body({ brand }: { brand: Brand }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(brand.intro)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="p-5">
      <div className="mb-4 flex items-center gap-3">
        <Avatar initials={brand.initials} bg={brand.avatarBg} fg={brand.avatarFg} size={44} />
        <div>
          <div className="text-lg font-medium">{brand.name}</div>
          <div className="text-[13px] text-fg-muted">{brand.category}</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ScoreRing score={brand.score} size={72} />
        <div>
          <div className="text-[11px] uppercase tracking-wide text-fg-faint">
            Totale fit-score
          </div>
          <div className="mt-1.5">
            <SignalBadge type={brand.badgeType} label={brand.badge} />
          </div>
        </div>
      </div>

      <SectionLabel>Waarom deze match</SectionLabel>
      <p className="text-sm leading-relaxed">{brand.why}</p>

      <SectionLabel>Fit per dimensie</SectionLabel>
      {brand.dimensions.map((d) => (
        <MetricBar key={d.label} label={d.label} value={d.value} labelWidth="w-36" />
      ))}

      <SectionLabel>
        <Flame size={12} className="text-gold" aria-hidden /> Timing-signalen
      </SectionLabel>
      <div className="flex flex-col gap-2">
        {brand.signals.map((s, i) => {
          const Icon = SIGNAL_ICONS[s.icon]
          return (
            <div key={i} className="flex items-center gap-2.5 text-[13px]">
              <Icon size={15} className="shrink-0 text-fg-muted" aria-hidden />
              {s.text}
            </div>
          )
        })}
      </div>

      <SectionLabel>
        <Route size={12} aria-hidden /> Warmste route naar de persoon
      </SectionLabel>
      <div className="space-y-2">
        <RouteNodeBox kind="Jij" name={brand.you.name} role={brand.you.role} accent="#4ea878" />
        <div className="flex justify-center text-fg-faint">
          <ArrowRight size={14} className="rotate-90" aria-hidden />
        </div>
        <RouteNodeBox
          kind="Connector"
          name={brand.connector.name}
          role={brand.connector.role}
          accent="#9b9a93"
          dots={brand.connector.strength}
        />
        <div className="flex justify-center text-fg-faint">
          <ArrowRight size={14} className="rotate-90" aria-hidden />
        </div>
        <RouteNodeBox kind="Doel" name={brand.target.name} role={brand.target.role} accent="#cda24a" />
      </div>

      <SectionLabel>
        <span className="flex flex-1 items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Mail size={12} aria-hidden /> Concept-introductie
            <span className="normal-case tracking-normal text-fg-faint">
              (double opt-in — klaar om door te sturen)
            </span>
          </span>
          <button
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-md border border-ink-600 px-2 py-1 text-[11px] normal-case tracking-normal text-fg hover:bg-ink-800"
          >
            {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
            {copied ? 'Gekopieerd' : 'Kopieer'}
          </button>
        </span>
      </SectionLabel>
      <p className="text-sm leading-relaxed">{brand.intro}</p>

      <SectionLabel>Open met dit argument (doel, niet logo)</SectionLabel>
      <blockquote
        className="bg-ink-850 px-3.5 py-3 text-sm italic leading-relaxed"
        style={{ borderLeft: '2px solid #cda24a' }}
      >
        “{brand.argument}”
      </blockquote>

      <SectionLabel>
        <Users size={12} aria-hidden /> Buying center
      </SectionLabel>
      <div>
        {brand.buyingCenter.map((b, i) => (
          <div
            key={i}
            className="flex items-center justify-between border-b border-ink-700 py-2 last:border-0"
          >
            <span className="flex items-center gap-2 text-[13px]">
              <User size={14} className="text-fg-faint" aria-hidden />
              {b.role}
              {b.primary && (
                <span className="rounded-md bg-gold/15 px-1.5 py-0.5 text-[10px] font-medium text-gold">
                  primaire beslisser
                </span>
              )}
            </span>
            <span className="text-xs text-fg-muted">{b.dept}</span>
          </div>
        ))}
      </div>

      <SectionLabel>
        <Calendar size={12} aria-hidden /> Ontmoet ze hier (events-circuit)
      </SectionLabel>
      <div>
        {brand.events.map((e, i) => (
          <div
            key={i}
            className="flex items-center justify-between border-b border-ink-700 py-2 last:border-0"
          >
            <span className="flex items-center gap-2 text-[13px]">
              <CalendarDays size={14} className="text-fg-faint" aria-hidden />
              {e.name}
            </span>
            <span className="text-xs text-fg-muted">{e.date}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BrandDrawer({ brand, onClose }: { brand: Brand | null; onClose: () => void }) {
  const [shown, setShown] = useState<Brand | null>(brand)
  const open = brand !== null

  useEffect(() => {
    if (brand) setShown(brand)
  }, [brand])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <>
      <div
        onClick={onClose}
        className={
          'fixed inset-0 z-40 bg-black/55 transition-opacity duration-200 ' +
          (open ? 'opacity-100' : 'pointer-events-none opacity-0')
        }
        aria-hidden
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={shown ? `Details voor ${shown.name}` : undefined}
        className={
          'drawer-scroll fixed right-0 top-0 z-50 h-full w-full max-w-[480px] overflow-y-auto border-l border-ink-700 bg-ink-900 transition-transform duration-200 ' +
          (open ? 'translate-x-0' : 'translate-x-full')
        }
      >
        <button
          onClick={onClose}
          aria-label="Sluiten"
          className="absolute right-3 top-3 z-10 rounded-md p-1.5 text-fg-muted hover:bg-ink-800 hover:text-fg"
        >
          <X size={18} aria-hidden />
        </button>
        {shown && <Body brand={shown} />}
      </aside>
    </>
  )
}
