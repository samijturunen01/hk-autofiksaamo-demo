/**
 * Service list selector (tab pattern). Prompt §9:
 *  - every panel sits in the same grid cell, so the area always has the height of the tallest
 *    panel and choosing a service never moves the page below it;
 *  - mouse hover previews a service after a short intent delay without selecting it; the preview
 *    stays while the pointer moves into the panel and returns to the selected service when the
 *    pointer leaves the whole selector. Touch, pen and keyboard select as usual.
 */
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { services } from '../data/services'
import { Arrow } from './ui'

const INTENT_MS = 100

export function ServiceSelector() {
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()
  const shown = preview ?? selected

  const select = (i: number, focus = false) => {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(i)
    track('service_interest', { service: services[i].id, location: 'home_selector' })
    if (focus) tabs.current[i]?.focus()
  }
  const onTabEnter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(i), INTENT_MS)
  }
  const onTabLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
  }
  const onSelectorLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    setPreview(null)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const last = services.length - 1
    const map: Record<string, number> = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }
    if (!(e.key in map)) return
    e.preventDefault()
    select(map[e.key], true)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12" onPointerLeave={onSelectorLeave} data-service-selector>
      <div role="tablist" aria-label="Palvelut" aria-orientation="vertical" className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:content-start lg:gap-3" onKeyDown={onKeyDown}>
        {services.map((s, i) => {
          const isSel = i === selected
          const isPrev = preview === i && !isSel
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={isSel}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={isSel ? 0 : -1}
              onClick={() => select(i)}
              onPointerEnter={onTabEnter(i)}
              onPointerLeave={onTabLeave}
              data-preview={isPrev ? 'true' : undefined}
              className={`group relative flex min-h-14 items-center justify-between gap-3 rounded-md border-2 px-4 py-3 text-left transition-[background-color,border-color,box-shadow] lg:min-h-24 lg:px-6 ${
                isSel ? 'border-blue bg-blue text-white extrude-sm' : isPrev ? 'border-logo bg-sign text-ink' : 'border-line bg-white text-ink hover:border-shadow'
              }`}
            >
              <span className="display text-[1.2rem] sm:text-[1.3rem] lg:text-[1.85rem]">{s.name}</span>
              <span aria-hidden="true" className={`hidden text-[0.95rem] font-bold not-italic lg:block ${isSel ? 'text-white/80' : 'text-steel'}`}>
                0{i + 1}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)]">
        {services.map((s, i) => {
          const active = i === shown
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              inert={!active}
              className={`flex flex-col [grid-area:1/1] ${active ? 'visible' : 'invisible'}`}
              data-service-panel={s.id}
            >
              <div className="frame extrude aspect-[16/10]">
                <ResponsiveImage name={s.image} alt={s.imageAlt} sizes="(min-width: 1312px) 720px, (min-width: 1024px) 56vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
              </div>
              <h3 className="mt-8 text-[1.75rem] text-ink sm:text-[2rem]">{s.title}</h3>
              <p className="mt-3 text-steel">{s.summary}</p>
              <ul className="tick-list mt-5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                {s.jobs.map((j) => (
                  <li key={j}>{j}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <Link to={`/palvelut/${s.slug}`} className="btn btn-ink">
                  <span>{s.name}: lue lisää</span>
                  <Arrow />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
