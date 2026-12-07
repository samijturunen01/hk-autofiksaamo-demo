/**
 * Work gallery: category filter (toggle buttons, aria-pressed) and a fullscreen viewer built on the
 * native <dialog> (focus trap, Escape and the top layer for free). Arrow keys move between photos.
 * Every photo is the company's own (Facebook), licence plates blurred.
 */
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { track } from '../core/analytics'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { categories, work, type Category } from '../data/work'

export function WorkGallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const items = work.filter((w) => filter === 'all' || w.category === filter).slice(0, limit)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const step = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length))
  const current = open === null ? null : items[open]
  const counts = Object.fromEntries(categories.map((c) => [c.id, work.filter((w) => w.category === c.id).length]))

  return (
    <div>
      {limit ? null : (
        <div role="group" aria-label="Rajaa kuvia ajoneuvon mukaan" className="flex flex-wrap gap-2">
          {[{ id: 'all' as const, label: 'Kaikki', n: work.length }, ...categories.map((c) => ({ ...c, n: counts[c.id] }))].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => {
                setFilter(c.id)
                track('cta_click', { location: 'gallery_filter', label: c.id })
              }}
              className={`min-h-11 rounded-md border-2 px-4 py-2 font-bold transition-colors ${filter === c.id ? 'border-blue bg-blue text-white' : 'border-line bg-white text-ink hover:border-shadow'}`}
            >
              {c.label} <span className={filter === c.id ? 'text-white/75' : 'text-steel'}>({c.n})</span>
            </button>
          ))}
        </div>
      )}

      <ul className={`grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 ${limit ? '' : 'mt-8'}`} data-gallery>
        {items.map((w, i) => (
          <li key={w.image} className={i % 7 === 0 && !limit ? 'col-span-2 lg:row-span-2' : ''}>
            <button type="button" onClick={() => setOpen(i)} className="group relative block h-full w-full text-left" aria-label={`Avaa kuva: ${w.title}`}>
              <span className={`frame block h-full ${i % 7 === 0 && !limit ? 'aspect-[4/3] lg:aspect-auto lg:min-h-full' : 'aspect-[4/3]'}`} data-reveal="photo">
                <ResponsiveImage
                  name={w.image}
                  alt={w.alt}
                  sizes={i % 7 === 0 && !limit ? '(min-width: 1312px) 820px, (min-width: 1024px) 64vw, calc(100vw - 2.5rem)' : '(min-width: 1312px) 400px, (min-width: 1024px) 31vw, calc(50vw - 1.5rem)'}
                  fill
                  imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-night/85 to-transparent p-3 pt-10 text-white sm:p-4">
                  <span className="text-[0.95rem] leading-tight font-bold sm:text-[1.05rem]">{w.title}</span>
                  <Expand className="size-4 flex-none opacity-80" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={current ? current.title : 'Kuva'}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null)
        }}
        className="m-auto max-h-[100dvh] w-full max-w-[100vw] bg-transparent p-0 backdrop:bg-night/92 sm:max-w-[min(92vw,70rem)]"
      >
        {current ? (
          <figure className="relative flex flex-col items-center p-3 sm:p-6">
            <div className="relative w-full">
              <ResponsiveImage name={current.image} alt={current.alt} sizes="(min-width: 1200px) 1100px, 100vw" imgClassName="mx-auto max-h-[78dvh] w-auto rounded-md object-contain" />
            </div>
            <figcaption className="mt-4 flex w-full flex-wrap items-center justify-between gap-3 text-white">
              <span className="text-[1.1rem] font-bold">{current.title}</span>
              <span className="text-white/70">
                {(open ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => step(-1)} className="btn btn-ghost-dark btn-sm" aria-label="Edellinen kuva">
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} className="btn btn-ghost-dark btn-sm" aria-label="Seuraava kuva">
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
              <button type="button" onClick={() => setOpen(null)} className="btn btn-white btn-sm" autoFocus>
                <X aria-hidden="true" className="size-5" />
                Sulje
              </button>
            </div>
          </figure>
        ) : null}
      </dialog>
    </div>
  )
}
