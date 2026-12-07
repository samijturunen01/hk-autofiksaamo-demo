import { Link } from 'react-router'
import { HkMark } from '../components/brand'
import { Arrow, CallButton } from '../components/ui'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { forms } from '../forms'

const allForms = Object.values(forms)
const fieldNames = ['ajoneuvon tyyppi', 'toivottu palvelu', 'ajoneuvon merkki ja malli', 'lisätiedot', 'nimi', 'puhelinnumero', 'sähköposti']

export function Privacy() {
  const notice = usePrivacyNotice(allForms, fieldNames)
  return (
    <>
      <section className="border-b border-line bg-white">
        <div className="wrap py-12 sm:py-16">
          <p className="eyebrow text-blue">HK Autofiksaamo</p>
          <h1 className="mt-4 text-[clamp(1.9rem,6.4vw,4rem)] text-ink">{notice.title}</h1>
          <span aria-hidden="true" className="gloss-rule mt-6" />
        </div>
      </section>
      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap">
          <PrivacyNotice
            forms={allForms}
            fieldNames={fieldNames}
            className="max-w-3xl space-y-4 text-[1.08rem]"
            headingClassName="mt-10 text-[1.7rem] text-ink"
            listClassName="tick-list space-y-1.5"
            linkClassName="text-link"
          />
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <section className="bg-paper">
      <div className="wrap grid items-center gap-10 py-20 sm:py-28 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
        <HkMark className="h-24 w-auto sm:h-36" />
        <div>
          <p className="eyebrow text-blue">Virhe 404</p>
          <h1 className="mt-4 text-[clamp(2.1rem,5.4vw,3.8rem)] text-ink">Tätä sivua ei löytynyt – mutta kiiltoa löytyy</h1>
          <p className="mt-5 max-w-xl text-[1.15rem] text-steel">Sivu on voinut siirtyä tai osoitteessa on kirjoitusvirhe. Tästä pääset eteenpäin:</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-ink">
              <span>Etusivulle</span>
              <Arrow />
            </Link>
            <Link to="/palvelut" className="btn btn-line text-ink">
              Palvelut
            </Link>
            <CallButton location="404" />
          </div>
        </div>
      </div>
    </section>
  )
}
