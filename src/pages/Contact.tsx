import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Faq } from '../components/Faq'
import { InquiryForm } from '../components/InquiryForm'
import { PageHead } from '../components/PageHead'
import { SectionHead } from '../components/ui'
import { track } from '../core/analytics'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { company } from '../data/company'
import { generalFaq } from '../data/services'

function Channel({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 border-b border-line py-5 last:border-b-0">
      <span className="grid size-11 flex-none place-items-center rounded-md bg-sign text-blue">{icon}</span>
      <div className="min-w-0">
        <h3 className="font-sans text-[1rem] font-bold tracking-normal not-italic text-steel">{title}</h3>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  )
}

export function Contact() {
  return (
    <>
      <PageHead crumbs={[{ to: '/yhteystiedot', label: 'Yhteystiedot' }]} eyebrow="Yhteystiedot" title="Kysy hintaa tai sovi aika">
        <p>Nopeimmin asia hoituu soittamalla numeroon 050&nbsp;566&nbsp;1436. Voit myös lähettää kyselyn alla olevalla lomakkeella, niin palaamme asiaan.</p>
      </PageHead>

      {/* Inquiry form first (Prompt §7) */}
      <section id="lomake" aria-labelledby="lomake-otsikko" className="scroll-mt-[var(--header-offset)] bg-paper py-14 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div className="rounded-md border border-line bg-white p-6 extrude sm:p-10">
            <h2 id="lomake-otsikko" className="text-[clamp(1.9rem,3.6vw,2.6rem)] text-ink">
              Hintakysely
            </h2>
            <p className="mt-3 mb-8 text-steel">Kerro ajoneuvo ja mitä haluat tehtävän, niin soitamme tai vastaamme sähköpostilla.</p>
            <InquiryForm headingId="lomake-otsikko" />
          </div>

          <aside aria-label="Muut yhteystavat">
            <ul>
              <Channel icon={<Phone aria-hidden="true" className="size-5" />} title="Puhelin">
                <PhoneLink phone={site.business.phone} location="contact" className="text-link display text-[1.7rem] whitespace-nowrap" />
              </Channel>
              <Channel icon={<Mail aria-hidden="true" className="size-5" />} title="Sähköposti">
                <EmailLink email={site.business.email} location="contact" className="text-link font-bold break-all" />
              </Channel>
              <Channel icon={<MessageCircle aria-hidden="true" className="size-5" />} title="Facebook">
                <ExternalLink href={company.messenger} onClick={() => track('cta_click', { location: 'contact', label: 'messenger' })} className="text-link font-bold">
                  Viesti Messengerissä
                </ExternalLink>
                <br />
                <ExternalLink href={company.facebook} className="text-link">
                  HK Autofiksaamon Facebook-sivu
                </ExternalLink>
              </Channel>
              <Channel icon={<MapPin aria-hidden="true" className="size-5" />} title="Osoite">
                <p className="font-bold">
                  {company.street}
                  <br />
                  {company.postal}
                </p>
              </Channel>
            </ul>
          </aside>
        </div>
      </section>

      {/* Map + company details */}
      <section aria-labelledby="sijainti-otsikko" className="border-t border-line bg-white py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHead id="sijainti-otsikko" eyebrow="Sijainti" title="Halli Salpakadulla">
              <p>Tunnistat hallin oven yllä olevasta sinisestä HK Autofiksaamon kyltistä.</p>
            </SectionHead>
            <div className="frame extrude-sm mt-8 aspect-[16/7]">
              <ResponsiveImage name="halli-kyltti" alt="HK Autofiksaamon ja Autoglymin kyltti hallin seinässä, puhelinnumero 050 566 1436" sizes="(min-width: 1312px) 500px, (min-width: 1024px) 38vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
            </div>
            <div className="mt-10">
              <h3 className="text-[1.6rem] text-ink">Yritystiedot</h3>
              <p className="mt-3">
                {site.business.legalName}
                <br />
                {company.street}, {company.postal}
                <br />
                Y-tunnus {site.business.businessId}
              </p>
              <p className="mt-4 text-[0.98rem] text-steel">Aukioloajoista ja lomista kerromme Facebook-sivullamme. Soita, niin sovitaan sinulle sopiva aika.</p>
            </div>
          </div>
          <div>
            <ClickToLoadEmbed
              title="Kartta: HK Autofiksaamo, Salpakatu 12 B, Joensuu"
              src={company.mapEmbed}
              buttonLabel="Näytä kartta"
              className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-md bg-night text-white sm:aspect-[16/11]"
              frameClassName="absolute inset-0 h-full w-full border-0"
              buttonClassName="btn btn-white relative z-10 mt-4"
            >
              <div aria-hidden="true" className="absolute inset-y-0 right-[-10%] w-[45%] -skew-x-12 bg-night-2" />
              <div className="relative z-10 px-6 text-center">
                <MapPin aria-hidden="true" className="mx-auto size-9 text-logo" />
                <p className="display mt-3 text-[1.6rem]">{company.street}, Joensuu</p>
                <p className="mt-2 max-w-sm text-white/80">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
              </div>
            </ClickToLoadEmbed>
            <div className="mt-4 flex flex-wrap gap-3">
              <ExternalLink href={company.directions} onClick={() => track('directions_click', { location: 'contact' })} className="btn btn-ink">
                <MapPin aria-hidden="true" className="size-5" />
                <span>Katso reittiohjeet</span>
              </ExternalLink>
              <ExternalLink href={company.google} className="btn btn-line text-ink">
                <span>Avaa Google Mapsissa</span>
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </ExternalLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk-otsikko" className="border-t border-line bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHead id="ukk-otsikko" eyebrow="Kysytyt kysymykset" title="Hyvä tietää" />
          <Faq items={generalFaq} />
        </div>
      </section>
    </>
  )
}
