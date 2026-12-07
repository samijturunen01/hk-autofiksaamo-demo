import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

/** Subpage header: breadcrumb trail, eyebrow, H1 with the extruded gloss rule, lead. */
export function PageHead({ crumbs = [], eyebrow, title, children, aside }: { crumbs?: { to: string; label: string }[]; eyebrow: string; title: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[-8rem] hidden h-[30rem] w-[22rem] -skew-x-12 bg-sign lg:block" />
      <div className="wrap relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end">
        <div>
          <nav aria-label="Murupolku">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.95rem] text-steel">
              <li>
                <Link to="/" className="hover:text-ink hover:underline">
                  Etusivu
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.to} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" className="size-4" />
                  <Link to={c.to} className="hover:text-ink hover:underline">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mt-8 text-blue">{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2.1rem,5.4vw,4.2rem)] text-ink">{title}</h1>
          <span aria-hidden="true" data-reveal="rule" className="gloss-rule mt-6" />
          {children ? <div className="mt-7 max-w-2xl text-[1.15rem] text-ink/85">{children}</div> : null}
        </div>
        {aside ? <div className="relative">{aside}</div> : null}
      </div>
    </section>
  )
}
