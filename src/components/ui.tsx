import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company } from '../data/company'

/** Click-to-call – the company's main channel (Facebook and Google list the mobile number). */
export function CallButton({ location, className = 'btn btn-blue', label }: { location: string; className?: string; label?: ReactNode }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={className}>
      <Phone aria-hidden="true" className="size-5 flex-none" strokeWidth={2.2} />
      <span className="whitespace-nowrap">{label ?? `Soita ${site.business.phone}`}</span>
    </PhoneLink>
  )
}

/** "Kysy hintaa" – the inquiry form on the contact page, optionally with a preselected service. */
export function AskLink({ location, className = 'btn btn-line', children = 'Kysy hintaa', service }: { location: string; className?: string; children?: ReactNode; service?: string }) {
  return (
    <Link to={`/yhteystiedot${service ? `?palvelu=${service}` : ''}#lomake`} className={className} onClick={() => track('cta_click', { location, label: 'kysy_hintaa' })}>
      <span>{children}</span>
      <Arrow />
    </Link>
  )
}

export function MessengerLink({ location, className = 'text-link font-bold' }: { location: string; className?: string }) {
  return (
    <ExternalLink href={company.messenger} className={className} onClick={() => track('cta_click', { location, label: 'messenger' })}>
      <MessageCircle aria-hidden="true" className="mr-1.5 inline size-5 align-[-0.2em]" />
      Viesti Messengerissä
    </ExternalLink>
  )
}

export function Arrow() {
  return <ArrowRight aria-hidden="true" className="size-5 flex-none" strokeWidth={2.2} />
}

/** Section heading with the extruded gloss rule. */
export function SectionHead({ eyebrow, title, children, id, tone = 'light', className = '' }: { eyebrow?: string; title: ReactNode; children?: ReactNode; id?: string; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${tone === 'dark' ? 'text-blue-mist' : 'text-blue'}`}>{eyebrow}</p> : null}
      <h2 id={id} className={`mt-4 text-[clamp(2rem,4.4vw,3.4rem)] ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {children ? <div className={`mt-6 text-[1.12rem] ${tone === 'dark' ? 'text-white/85' : 'text-steel'}`}>{children}</div> : null}
    </div>
  )
}

export function Stars({ count = 5, className = 'size-4' }: { count?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-logo" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${className} ${i < count ? '' : 'opacity-25'}`} fill="currentColor">
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </span>
  )
}
