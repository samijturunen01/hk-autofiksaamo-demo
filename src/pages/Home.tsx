import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { Hero } from '../components/Hero'
import { Reviews } from '../components/Reviews'
import { ServiceSelector } from '../components/ServiceSelector'
import { WorkGallery } from '../components/WorkGallery'
import { Arrow, AskLink, CallButton, SectionHead } from '../components/ui'
import { track } from '../core/analytics'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { company, ownWords } from '../data/company'
import { vehicles } from '../data/work'

const facts = [
  { k: 'Oma halli', v: 'Salpakadulla – isokin kalusto mahtuu sisään' },
  { k: 'Vuodesta 2000', v: 'kaupparekisterissä HK Autofiksaamona' },
  { k: 'Autoglym', v: 'käsittelypiste: pesut, vahaukset, kiillotukset, sisäpesut' },
]

export function Home() {
  return (
    <>
      <Hero />

      {/* In the company's own words + key facts */}
      <section aria-labelledby="omin-sanoin" className="border-y border-line bg-white py-14 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <p className="eyebrow text-blue">Mitä me teemme</p>
            <h2 id="omin-sanoin" className="sr-only">
              Mitä HK Autofiksaamo tekee
            </h2>
            <blockquote className="mt-5">
              {ownWords.map((w) => (
                <p key={w} className="display mt-2 text-[clamp(1.45rem,3vw,2.35rem)] leading-[1.15] text-ink first:mt-0">
                  {w}
                </p>
              ))}
            </blockquote>
            <p className="mt-5 text-steel">— HK Autofiksaamo Facebook-sivullaan</p>
          </div>
          <dl className="grid content-start gap-0 border-t border-line">
            {facts.map((f) => (
              <div key={f.k} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="display text-[1.45rem] text-blue">{f.k}</dt>
                <dd className="text-steel">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="palvelut-otsikko" className="bg-paper py-16 sm:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead id="palvelut-otsikko" eyebrow="Palvelut" title="Pesusta pinnoitukseen" />
            <Link to="/palvelut" className="text-link mb-2 font-bold">
              Kaikki palvelut
            </Link>
          </div>
          <span aria-hidden="true" data-reveal="rule" className="gloss-rule mt-6" />
          <div className="mt-10 sm:mt-14">
            <ServiceSelector />
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section aria-labelledby="ajoneuvot-otsikko" className="on-dark relative overflow-hidden bg-night py-16 text-white sm:py-24">
        <div aria-hidden="true" className="absolute top-0 right-[-10%] h-full w-[40%] -skew-x-12 bg-night-2" />
        <div className="wrap relative">
          <SectionHead id="ajoneuvot-otsikko" tone="dark" eyebrow="Ajoneuvot" title="Henkilöautosta linja-autoon">
            <p>Sama huolellisuus, oli kyseessä työmaan pakettiauto, kesän vene tai Corvette vuodelta 1963.</p>
          </SectionHead>
          <ul className="mt-12 border-t border-white/15">
            {vehicles.map((v) => (
              <li key={v.id} className="border-b border-white/15">
                <Link to={`/ajoneuvot#${v.id}`} className="group grid items-center gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_9rem] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_9rem] md:gap-8">
                  <span className="display text-[1.7rem] text-white transition-colors group-hover:text-blue-mist sm:text-[2.2rem]">{v.title}</span>
                  <span className="hidden text-white/75 md:block">{v.lead}</span>
                  <span className="frame hidden aspect-[4/3] w-36 justify-self-end sm:block">
                    <ResponsiveImage name={v.photos[0]} alt="" sizes="144px" fill imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section aria-labelledby="tyot-otsikko" className="bg-paper py-16 sm:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead id="tyot-otsikko" eyebrow="Työnäytteet" title="Taas kiiltää">
              <p>Kuvia hallista ja pihalta – kaikki omia töitämme.</p>
            </SectionHead>
            <Link to="/tyonaytteet" className="btn btn-ink mb-1 self-start md:self-auto">
              <span>Kaikki työnäytteet</span>
              <Arrow />
            </Link>
          </div>
          <div className="mt-10">
            <WorkGallery limit={6} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="arviot-otsikko" className="border-t border-line bg-white py-16 sm:py-24">
        <div className="wrap">
          <SectionHead id="arviot-otsikko" eyebrow="Asiakkaat sanovat" title="Puhdas auto, parempi mieli" />
          <div className="mt-10">
            <Reviews />
          </div>
        </div>
      </section>

      {/* How to get a price */}
      <section aria-labelledby="hinta-otsikko" className="bg-sign py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHead id="hinta-otsikko" eyebrow="Hinta" title="Mitä se maksaa?">
            <p>Hinta riippuu ajoneuvon koosta, kunnosta ja siitä, mitä haluat tehtävän. Kerro ne puhelimessa tai lomakkeella, niin saat hinnan juuri sinun ajoneuvollesi.</p>
          </SectionHead>
          <ol className="grid gap-4 self-end">
            {[
              ['Soita tai kysy lomakkeella', 'Puhelimella asia on nopeimmin sovittu. Lomakkeella ja Messengerissä voit kysyä milloin vain.'],
              ['Kerro ajoneuvo ja toive', 'Esimerkiksi pakettiauton ulko- ja sisäpesu tai henkilöauton kiillotus ja vahaus.'],
              ['Sovitaan aika ja hinta', 'Tuo ajoneuvo Salpakadulle sovittuna aikana.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5 rounded-md bg-white p-5 sm:p-6">
                <span className="display grid size-12 flex-none place-items-center rounded-md bg-blue text-[1.5rem] text-white extrude-sm">{i + 1}</span>
                <span>
                  <span className="block text-[1.15rem] font-bold">{t}</span>
                  <span className="mt-1 block text-steel">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The hall – where to find us */}
      <section aria-labelledby="halli-otsikko" className="bg-white py-16 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="frame extrude aspect-[4/3] lg:order-2" data-reveal="photo">
            <ResponsiveImage name="halli" alt="HK Autofiksaamon halli Salpakadulla: tummat hallin ovet punaisin karmein, yllä HK Autofiksaamon ja Autoglymin kyltti, edessä kiillotettu Chevrolet" sizes="(min-width: 1312px) 600px, (min-width: 1024px) 46vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover object-[50%_30%]" />
          </div>
          <div>
            <SectionHead id="halli-otsikko" eyebrow="Löydät meidät" title="Sininen HK-kyltti Salpakadulla">
              <p>Halli on Salpakatu 12 B:ssä. Tunnistat sen oven yllä olevasta HK Autofiksaamon ja Autoglymin kyltistä.</p>
            </SectionHead>
            <p className="mt-6 flex items-center gap-2 text-[1.15rem] font-bold">
              <MapPin aria-hidden="true" className="size-5 text-blue" />
              {company.street}, {company.postal}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ExternalLink href={company.directions} onClick={() => track('directions_click', { location: 'home' })} className="btn btn-ink">
                <span>Katso reittiohjeet</span>
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </ExternalLink>
              <Link to="/yhteystiedot" className="btn btn-line text-ink">
                Yhteystiedot
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}

export function ClosingCta({ service }: { service?: string }) {
  return (
    <section aria-labelledby="lopetus-otsikko" className="on-dark relative overflow-hidden bg-blue py-16 text-white sm:py-20">
      <div aria-hidden="true" className="absolute inset-y-0 right-[-6%] w-[34%] -skew-x-12 bg-logo/45" />
      <div aria-hidden="true" className="absolute inset-y-0 right-[24%] hidden w-[3%] -skew-x-12 bg-shadow/50 md:block" />
      <div className="wrap relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <h2 id="lopetus-otsikko" className="text-[clamp(2.1rem,5vw,3.8rem)] text-white">
            Laitetaanko sinunkin kulkupelisi kiiltämään?
          </h2>
          <p className="mt-4 max-w-2xl text-[1.15rem] text-white/90">Soita ja kerro, mitä ajoneuvolle pitäisi tehdä. Sovitaan aika ja hinta.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <CallButton location="closing" className="btn btn-white" />
          <AskLink location="closing" service={service} className="btn btn-ghost-dark" />
        </div>
      </div>
    </section>
  )
}
