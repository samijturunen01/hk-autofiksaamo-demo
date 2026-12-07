import { PageHead } from '../components/PageHead'
import { SectionLink } from '../core/routing/links'
import { AskLink, CallButton } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { work, vehicles } from '../data/work'
import { ClosingCta } from './Home'

const altFor = (image: string) => work.find((w) => w.image === image)?.alt ?? ''

export function Vehicles() {
  return (
    <>
      <PageHead crumbs={[{ to: '/ajoneuvot', label: 'Ajoneuvot' }]} eyebrow="Ajoneuvot" title="Henkilöautosta linja-autoon" aside={<CallButton location="vehicles_head" />}>
        <p>Pesemme, kiillotamme ja vahaamme henkilö-, paketti- ja kuorma-autot, veneet ja moottoripyörät. Hallissa ovat saaneet kiiltonsa myös linja-auto ja Corvette Sting Ray -63.</p>
        <nav aria-label="Ajoneuvotyypit" className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {vehicles.map((v) => (
              <li key={v.id}>
                <SectionLink to={`#${v.id}`} className="inline-flex min-h-11 items-center rounded-md border-2 border-line bg-white px-3.5 font-bold hover:border-shadow">
                  {v.title}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      {vehicles.map((v, i) => (
        <section key={v.id} id={v.id} aria-labelledby={`${v.id}-otsikko`} className={`scroll-mt-[var(--header-offset)] py-16 sm:py-24 ${i % 2 ? 'bg-white' : 'bg-paper'}`}>
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <p className="display text-[1.1rem] text-blue">0{i + 1}</p>
              <h2 id={`${v.id}-otsikko`} className="mt-2 text-[clamp(2rem,4vw,3.2rem)] text-ink">
                {v.title}
              </h2>
              <span aria-hidden="true" data-reveal="rule" className="gloss-rule mt-5" />
              <p className="mt-6 text-[1.12rem] text-steel">{v.lead}</p>
              <ul className="tick-list mt-5 space-y-1.5">
                {v.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {v.quote ? (
                <figure className="mt-8 border-l-4 border-logo pl-5">
                  <blockquote className="display text-[1.35rem] leading-snug text-ink">”{v.quote.text}”</blockquote>
                  <figcaption className="mt-2 text-[0.95rem] text-steel">HK Autofiksaamo Facebookissa, {v.quote.date}</figcaption>
                </figure>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-3">
                <AskLink location={`vehicles_${v.id}`} className="btn btn-blue" />
              </div>
            </div>
            <ul className={`grid gap-4 ${v.photos.length > 2 ? 'grid-cols-2' : 'sm:grid-cols-2'}`}>
              {v.photos.map((p, j) => (
                <li key={p} className={v.photos.length > 2 && j === 0 ? 'col-span-2' : ''}>
                  <div className={`frame ${j === 0 ? 'extrude' : 'extrude-sm'} aspect-[4/3]`} data-reveal="photo">
                    <ResponsiveImage
                      name={p}
                      alt={altFor(p)}
                      sizes={v.photos.length > 2 && j === 0 ? '(min-width: 1312px) 720px, (min-width: 1024px) 56vw, calc(100vw - 2.5rem)' : '(min-width: 1312px) 350px, (min-width: 1024px) 28vw, calc(50vw - 1.5rem)'}
                      fill
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <ClosingCta />
    </>
  )
}
