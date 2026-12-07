import { Link } from 'react-router'
import { Faq } from '../components/Faq'
import { PageHead } from '../components/PageHead'
import { Arrow, CallButton, SectionHead } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { generalFaq, services } from '../data/services'
import { ClosingCta } from './Home'

export function Services() {
  return (
    <>
      <PageHead crumbs={[{ to: '/palvelut', label: 'Palvelut' }]} eyebrow="Palvelut" title="Pesut, kiillotus, vahaus ja pinnoitus" aside={<CallButton location="services_head" />}>
        <p>Kolme palvelua, jotka kulkevat käsi kädessä: puhdas pinta, kiilto takaisin ja suoja pinnalle. Henkilöautoille, paketti- ja kuorma-autoille, veneille ja moottoripyörille.</p>
      </PageHead>

      <section aria-label="Palvelut" className="bg-paper py-14 sm:py-20">
        <ol className="wrap grid gap-14 sm:gap-20">
          {services.map((s, i) => (
            <li key={s.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`frame extrude aspect-[16/10] ${i % 2 ? 'lg:order-2' : ''}`} data-reveal="photo">
                <ResponsiveImage name={s.image} alt={s.imageAlt} sizes="(min-width: 1312px) 600px, (min-width: 1024px) 46vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
              </div>
              <div>
                <p className="display text-[1.1rem] text-blue">0{i + 1}</p>
                <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink">{s.name}</h2>
                <p className="mt-4 text-[1.12rem] text-steel">{s.summary}</p>
                <ul className="tick-list mt-5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {s.jobs.map((j) => (
                    <li key={j}>{j}</li>
                  ))}
                </ul>
                <Link to={`/palvelut/${s.slug}`} className="btn btn-ink mt-7">
                  <span>{s.name}: lue lisää</span>
                  <Arrow />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ukk-otsikko" className="border-t border-line bg-white py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHead id="ukk-otsikko" eyebrow="Kysytyt kysymykset" title="Ennen kuin soitat" />
          <Faq items={generalFaq} />
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
