import { useMemo, useState } from 'react'
import { INTERVIEW } from '../../data/careers'

// ─────────────────────────────────────────────────────────────
//  Selector de horario de entrevista. Genera los próximos días corridos (desde
//  HOY, con sábados y domingos) + las horas de `INTERVIEW.hours`, tacha las horas
//  de hoy que ya pasaron y sube al padre el `slotId` + su etiqueta legible.
//  NO bloquea horarios: varias personas pueden elegir el mismo (las capacitaciones
//  son grupales). Solo `transform`/`opacity` para lo animado.
// ─────────────────────────────────────────────────────────────

export interface SlotChoice {
  slotId: string // "YYYY-MM-DD_HH"
  label: string // "martes 9 de sep · 10:00"
}

const pad = (n: number) => String(n).padStart(2, '0')
const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

const dayFmt = new Intl.DateTimeFormat('es-EC', { weekday: 'short', day: 'numeric', month: 'short' })
const longDayFmt = new Intl.DateTimeFormat('es-EC', { weekday: 'long', day: 'numeric', month: 'short' })

/** Queda al menos una hora por delante hoy (misma regla que `isPast` más abajo). */
function hasHoursLeftToday(now: Date): boolean {
  return INTERVIEW.hours.some((h) => h > now.getHours())
}

/**
 * Próximos N días corridos a partir de HOY, fines de semana incluidos. Si hoy ya
 * no queda ninguna hora libre (p. ej. son las 19:00), se arranca desde mañana en
 * vez de mostrar un día entero tachado.
 */
function upcomingDays(count: number): Date[] {
  const now = new Date()
  const d = new Date(now)
  d.setHours(0, 0, 0, 0)
  if (!hasHoursLeftToday(now)) d.setDate(d.getDate() + 1)
  const out: Date[] = []
  while (out.length < count) {
    out.push(new Date(d))
    d.setDate(d.getDate() + 1)
  }
  return out
}

export default function InterviewScheduler({
  value,
  onChange,
}: {
  value: SlotChoice | null
  onChange: (choice: SlotChoice) => void
}) {
  const days = useMemo(() => upcomingDays(INTERVIEW.daysAhead), [])
  const [activeDay, setActiveDay] = useState<string>(() => (days[0] ? dateKey(days[0]) : ''))

  const now = new Date()
  const activeDate = days.find((d) => dateKey(d) === activeDay) ?? days[0]

  return (
    <div>
      {/* Selector de día — tira horizontal desplazable */}
      <div className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 pb-2">
        {days.map((d) => {
          const key = dateKey(d)
          const isActive = key === activeDay
          const isToday = key === dateKey(now)
          const parts = dayFmt.formatToParts(d)
          const wd = isToday ? 'Hoy' : (parts.find((p) => p.type === 'weekday')?.value ?? '')
          const day = parts.find((p) => p.type === 'day')?.value ?? ''
          const mon = parts.find((p) => p.type === 'month')?.value ?? ''
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveDay(key)}
              aria-pressed={isActive}
              aria-label={isToday ? `Hoy, ${longDayFmt.format(d)}` : longDayFmt.format(d)}
              className={`flex shrink-0 flex-col items-center rounded-xl border px-3.5 py-2.5 transition-all active:scale-[0.97] ${
                isActive
                  ? 'border-connexo bg-connexo text-black'
                  : 'border-white/10 text-white/60 hover:border-white/25 hover:text-white'
              }`}
            >
              <span className="text-[10px] font-medium uppercase tracking-wide opacity-70">
                {wd}
              </span>
              <span className="font-heading text-lg leading-none">{day}</span>
              <span className="text-[10px] uppercase tracking-wide opacity-70">{mon}</span>
            </button>
          )
        })}
      </div>

      {/* Selector de hora */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {INTERVIEW.hours.map((h) => {
          const slotId = `${activeDay}_${pad(h)}`
          // Si el día activo es hoy y la hora ya pasó, no se puede agendar.
          const disabled =
            !!activeDate && dateKey(activeDate) === dateKey(now) && h <= now.getHours()
          const isSelected = value?.slotId === slotId
          return (
            <button
              key={h}
              type="button"
              disabled={disabled}
              onClick={() => {
                const label = `${longDayFmt.format(activeDate)} · ${pad(h)}:00`
                onChange({ slotId, label })
              }}
              aria-pressed={isSelected}
              className={`rounded-lg border py-2.5 text-sm font-medium transition-all active:scale-[0.97] ${
                isSelected
                  ? 'border-connexo bg-connexo text-black'
                  : disabled
                    ? 'cursor-not-allowed border-white/[0.06] text-white/20 line-through'
                    : 'border-white/10 text-white/70 hover:border-connexo/50 hover:text-white'
              }`}
            >
              {pad(h)}:00
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-xs text-white/35">
        Las horas que ya pasaron aparecen tachadas. Varias personas pueden elegir el
        mismo horario.
      </p>
    </div>
  )
}
