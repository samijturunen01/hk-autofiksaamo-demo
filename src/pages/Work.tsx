import { PageHead } from '../components/PageHead'
import { WorkGallery } from '../components/WorkGallery'
import { AskLink } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { company } from '../data/company'
import { ClosingCta } from './Home'

export function Work() {
  return (
    <>
      <PageHead crumbs={[{ to: '/tyonaytteet', label: 'Työnäytteet' }]} eyebrow="Työnäytteet" title="Kiiltoa Salpakadulta" aside={<AskLink location="work_head" className="btn btn-blue" />}>
        <p>
          Kuvia hallista ja pihalta: henkilöautoja, linja-auto, veneitä, moottoripyöriä ja Corvette Sting Ray -63. Kaikki kuvat ovat HK Autofiksaamon omia, ja lisää löytyy{' '}
          <ExternalLink href={company.facebook} className="text-link font-bold">
            Facebook-sivulta
          </ExternalLink>
          .
        </p>
      </PageHead>
      <section aria-label="Kuvagalleria" className="bg-paper py-12 sm:py-16">
        <div className="wrap">
          <WorkGallery />
          <p className="mt-6 text-[0.95rem] text-steel">Rekisterikilvet on sumennettu kuvista.</p>
        </div>
      </section>
      <ClosingCta />
    </>
  )
}
