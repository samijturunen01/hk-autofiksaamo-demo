/**
 * Home hero – "oversized headline first, a strip of finished work below it" (docs/PROJECT_STATUS.md
 * → Creative direction). The strongest proof is the variety of the work (cars, a coach, a 1963
 * Corvette, boats), so four of the company's own photos form the strip; each frame carries the
 * HK extrusion shadow. Signature moment "Kiiltoveto": a slanted reflection sweeps across the
 * strip like light over freshly polished paint while the shadows slide out (CSS, ~1.3 s, once).
 */
import { MapPin } from 'lucide-react'
import { useEffect, type CSSProperties } from 'react'
import { endIntro, hasIntro } from '../core/intro'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { company } from '../data/company'
import { RatingBadges } from './Reviews'
import { AskLink, CallButton } from './ui'

const strip: { image: ImageName; alt: string; label: string; phone?: boolean }[] = [
  { image: 'mersu-edesta', alt: 'Sininen Mercedes-Benz coupé kiiltävänä HK Autofiksaamon hallissa', label: 'Henkilöautot', phone: true },
  { image: 'linja-auto', alt: 'Keltainen linja-auto pestynä ja kiillotettuna hallin pihalla', label: 'Linja-autot', phone: true },
  { image: 'corvette-kiilto', alt: 'Kiillotetun mustan Corvette Sting Rayn pinnassa heijastuvat pilvet', label: 'Klassikot' },
  { image: 'fairline-vene', alt: 'Valkoinen moottorivene trailerilla pihalla', label: 'Veneet' },
]

export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-paper">
      <div aria-hidden="true" className="absolute inset-y-0 right-[-12%] -z-10 w-[58%] -skew-x-12 bg-sign" />
      <div className="wrap flex flex-col pt-5 pb-6 sm:pt-9 lg:min-h-[calc(100svh-4.5rem)] lg:max-h-[56rem] lg:justify-center lg:py-[3.5svh]">
        <p className="eyebrow text-blue">
          <span>
            Salpakatu 12 B · Joensuu<span className="hidden sm:inline"> · vuodesta 2000</span>
          </span>
        </p>
        <div className="mt-3 grid gap-4 sm:mt-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-12">
          <h1 id="hero-title" className="text-ink">
            <span className="block text-[clamp(2.6rem,min(8.2vw,12.5svh),7.4rem)] leading-[0.92] text-logo">Uuteen kiiltoon.</span>
            <span className="mt-2 block text-[clamp(1.35rem,min(3vw,5svh),2.6rem)] leading-[1.08] sm:mt-3">Pesut, kiillotukset ja vahaukset Joensuussa</span>
          </h1>
          <div className="lg:pb-2">
            <p className="max-w-[34rem] text-[1.02rem] text-ink/85 sm:text-[1.15rem]">
              Henkilö-, paketti- ja kuorma-autot, veneet ja moottoripyörät – ulkoa ja sisältä, omassa hallissa Salpakadulla. Soita, niin sovitaan aika ja hinta.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
              <CallButton
                location="hero"
                className="btn btn-blue px-3 sm:px-6"
                label={
                  <>
                    Soita<span className="hidden sm:inline"> 050&nbsp;566&nbsp;1436</span>
                  </>
                }
              />
              <AskLink location="hero" className="btn btn-line bg-white/60 px-3 text-ink sm:px-6" />
            </div>
          </div>
        </div>

        <ul className="hero-strip mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-4 lg:mt-[4.5svh]" aria-label="Töitämme">
          {strip.map((s, i) => (
            <li key={s.image} className={s.phone ? '' : 'hidden md:block'} style={{ '--i': i } as CSSProperties}>
              <figure>
                <div className="frame frame-shadow extrude-sm sm:extrude h-[clamp(7.5rem,17svh,10rem)] sm:h-[clamp(9rem,22svh,15rem)] lg:h-[clamp(9rem,25svh,17rem)]">
                  <ResponsiveImage
                    name={s.image}
                    alt={s.alt}
                    priority={i === 0}
                    sizes="(min-width: 1312px) 300px, (min-width: 768px) calc(25vw - 2.5rem), calc(50vw - 1.6rem)"
                    fill
                    imgClassName="h-full w-full object-cover"
                  />
                  <span aria-hidden="true" className="sweep" />
                </div>
                <figcaption className="mt-2.5 hidden text-[0.95rem] font-bold text-steel sm:block">{s.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2 text-[0.98rem] sm:mt-6">
          <RatingBadges />
          <p className="flex items-center gap-1.5 text-steel">
            <MapPin aria-hidden="true" className="size-4 text-blue" />
            {company.street}, {company.postal}
          </p>
        </div>
      </div>
    </section>
  )
}
