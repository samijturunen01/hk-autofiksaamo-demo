import type { ComponentType } from 'react'
import { Link } from 'react-router'
import { Faq } from '../components/Faq'
import { PageHead } from '../components/PageHead'
import { Arrow, AskLink, CallButton, SectionHead } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { services, type Service } from '../data/services'
import { ClosingCta } from './Home'

function ServicePage({ s }: { s: Service }) {
  const others = services.filter((o) => o.id !== s.id)
  return (
    <>
      <PageHead
        crumbs={[
          { to: '/palvelut', label: 'Palvelut' },
          { to: `/palvelut/${s.slug}`, label: s.name },
        ]}
        eyebrow={s.name}
        title={s.title}
        aside={
          <div className="frame extrude aspect-[4/3]">
            <ResponsiveImage name={s.image} alt={s.imageAlt} priority sizes="(min-width: 1312px) 420px, (min-width: 1024px) 30vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
          </div>
        }
      >
        <p>{s.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <CallButton location={`service_${s.id}`} />
          <AskLink location={`service_${s.id}`} service={s.formValue} className="btn btn-line text-ink" />
        </div>
      </PageHead>

      {/* Need + what is included */}
      <section aria-labelledby="sisalto-otsikko" className="bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <SectionHead id="sisalto-otsikko" eyebrow="Miksi" title={s.need.title}>
            <p>{s.need.text}</p>
          </SectionHead>
          <ul className="grid gap-4">
            {s.includes.map((x) => (
              <li key={x.title} className="rounded-md border border-line bg-white p-6 sm:p-7">
                <h3 className="text-[1.5rem] text-ink">{x.title}</h3>
                <p className="mt-2 text-steel">{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof photos */}
      <section aria-labelledby="kuvat-otsikko" className="bg-white py-16 sm:py-24">
        <div className="wrap">
          <SectionHead id="kuvat-otsikko" eyebrow="Omia töitämme" title={s.proofTitle} />
          <ul className={`mt-10 grid gap-5 ${s.proof.length > 2 ? 'md:grid-cols-3' : s.proof.length === 2 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
            {s.proof.map((p) => (
              <li key={p.image}>
                <figure>
                  <div className="frame extrude-sm aspect-[4/3]" data-reveal="photo">
                    <ResponsiveImage name={p.image} alt={p.alt} sizes="(min-width: 1312px) 400px, (min-width: 768px) 31vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
                  </div>
                  <figcaption className="mt-3 font-bold text-steel">{p.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* For whom + price */}
      <section aria-labelledby="kenelle-otsikko" className="bg-sign py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead id="kenelle-otsikko" eyebrow="Kenelle" title="Kenelle tämä sopii" />
            <ul className="tick-list mt-8 space-y-3 text-[1.1rem]">
              {s.forWhom.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-md bg-white p-6 sm:p-9 extrude">
            <h2 className="text-[clamp(1.7rem,3vw,2.3rem)] text-ink">Mistä hinta muodostuu?</h2>
            <ul className="tick-list mt-5 space-y-2">
              {s.priceFactors.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-5 text-steel">Kerro ajoneuvo ja toive, niin saat hinnan juuri sinun ajoneuvollesi.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton location={`service_${s.id}_price`} />
              <AskLink location={`service_${s.id}_price`} service={s.formValue} className="btn btn-line text-ink" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-otsikko" className="bg-white py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHead id="faq-otsikko" eyebrow="Kysytyt kysymykset" title={`${s.name}: kysyttyä`} />
            <nav aria-label="Muut palvelut" className="mt-10">
              <p className="font-bold text-steel">Muut palvelut</p>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link to={`/palvelut/${o.slug}`} className="text-link inline-flex items-center gap-2 text-[1.1rem] font-bold">
                      {o.name}
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <Faq items={s.faq} />
        </div>
      </section>

      <ClosingCta service={s.formValue} />
    </>
  )
}

export const servicePages: Record<string, ComponentType> = Object.fromEntries(
  services.map((s) => {
    const Page = () => <ServicePage s={s} />
    Page.displayName = `Service_${s.id}`
    return [`service-${s.id}`, Page]
  }),
)
