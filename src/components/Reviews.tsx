/**
 * Social proof (Prompt §6): verbatim reviews with text (Google 5 ★ and Facebook recommendations),
 * the true overall Google rating and count, the Facebook recommendation share, the check date,
 * links to all reviews and the source statement. No review markup in structured data.
 */
import { ExternalLink } from '../core/media/links'
import { company, ratings, reviews } from '../data/company'
import { Stars } from './ui'

export function RatingBadges({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  const muted = tone === 'dark' ? 'text-white/75' : 'text-steel'
  return (
    <div className={`flex flex-wrap gap-x-7 gap-y-2 ${className}`}>
      <p className="flex items-center gap-2">
        <Stars className="size-4" />
        <span>
          <strong className="text-[1.1rem]">{ratings.google.score}</strong> <span className={muted}>Google · {ratings.google.count} arvostelua</span>
        </span>
      </p>
      <p>
        <strong className="text-[1.1rem]">{ratings.facebook.share}</strong> <span className={muted}>suosittelee Facebookissa · {ratings.facebook.count} arviota</span>
      </p>
    </div>
  )
}

export function Reviews({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div>
      <ul className="grid gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.name} className={`flex flex-col rounded-md p-6 sm:p-7 ${dark ? 'bg-night-2 text-white' : 'border border-line bg-white'}`}>
            <figure className="flex h-full flex-col">
              <div className={`flex flex-wrap items-center justify-between gap-2 text-[0.88rem] ${dark ? 'text-white/70' : 'text-steel'}`}>
                {r.stars ? (
                  <span className="flex items-center gap-2">
                    <Stars count={r.stars} />
                    <span className="sr-only">{r.stars} tähteä viidestä</span>
                  </span>
                ) : (
                  <span className={`font-bold ${dark ? 'text-blue-mist' : 'text-blue'}`}>Suosittelee</span>
                )}
                <span>
                  {r.source === 'Google' ? 'Google-arvostelu' : 'Facebook-suositus'} · {r.when}
                </span>
              </div>
              <blockquote className={`display mt-5 text-[1.45rem] leading-snug sm:text-[1.6rem] ${dark ? 'text-white' : 'text-ink'}`}>
                <p>”{r.text}”</p>
              </blockquote>
              <figcaption className={`mt-auto pt-5 font-bold ${dark ? 'text-white/85' : ''}`}>{r.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className={`mt-8 flex flex-col gap-4 border-t pt-6 md:flex-row md:items-end md:justify-between ${dark ? 'border-white/15' : 'border-line'}`}>
        <div>
          <RatingBadges tone={tone} />
          <p className={`mt-3 max-w-2xl text-[0.95rem] ${dark ? 'text-white/70' : 'text-steel'}`}>
            Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista ja Facebook-sivulta. Arvosana ja arvioiden määrä tarkistettu {company.checked}.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <ExternalLink href={ratings.google.url} className={`text-link font-bold ${dark ? 'text-white' : ''}`}>
            Kaikki Google-arvostelut
          </ExternalLink>
          <ExternalLink href={ratings.facebook.url} className={`text-link font-bold ${dark ? 'text-white' : ''}`}>
            Facebook-sivu
          </ExternalLink>
        </div>
      </div>
    </div>
  )
}
