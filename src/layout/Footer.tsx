import { Link } from 'react-router'
import { Logo } from '../components/brand'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { HomeLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { company } from '../data/company'
import { services } from '../data/services'

const head = 'eyebrow text-white'

export function Footer() {
  return (
    <footer className="on-dark border-t-[6px] border-frame bg-night pb-24 text-white/80 lg:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <HomeLink className="inline-block">
            <Logo tone="white" className="h-11 w-auto" />
          </HomeLink>
          <p className="mt-5 max-w-xs">Pesut, kiillotukset ja vahaukset henkilö-, paketti- ja kuorma-autoille, veneille ja moottoripyörille Joensuun Salpakadulla.</p>
        </div>
        <div>
          <h2 className={head}>Ota yhteyttä</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <PhoneLink phone={site.business.phone} location="footer" className="text-link text-lg font-bold whitespace-nowrap text-white" />
            </li>
            <li>
              <EmailLink email={site.business.email} location="footer" className="text-link break-all text-white" />
            </li>
            <li>
              <ExternalLink href={company.facebook} className="text-link text-white">
                Facebook
              </ExternalLink>
            </li>
          </ul>
          <p className="mt-4">
            {company.street}
            <br />
            {company.postal}
          </p>
        </div>
        <nav aria-label="Palvelut">
          <h2 className={head}>Palvelut</h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/palvelut/${s.slug}`} className="hover:text-white hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Lisää sivuja">
          <h2 className={head}>Tutustu</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <Link to="/ajoneuvot" className="hover:text-white hover:underline">
                Ajoneuvot
              </Link>
            </li>
            <li>
              <Link to="/tyonaytteet" className="hover:text-white hover:underline">
                Työnäytteet
              </Link>
            </li>
            <li>
              <Link to="/yhteystiedot" className="hover:text-white hover:underline">
                Yhteystiedot ja hintakysely
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.95rem] md:flex-row md:items-center md:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="underline underline-offset-4 hover:text-white" />
            <DemoNotice className="text-white/80">– Hades Designin konsepti HK Autofiksaamolle, ei yrityksen virallinen verkkosivusto.</DemoNotice>
          </div>
        </div>
      </div>
    </footer>
  )
}
