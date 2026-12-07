/**
 * Verified company content for HK Autofiksaamo. Every fact has a source and a check date in
 * docs/CONTENT_SOURCES.md (checked 7.12.2026). Contact basics (name, phone, email, address,
 * Business ID) live in site.config.ts → business. No opening hours are published anywhere, so the
 * site shows none and has no live open status.
 */

const PLACE_ID = 'ChIJb1EI6PaGm0YR_0u1yxIdoU8'
const Q = encodeURIComponent('HK Autofiksaamo, Salpakatu 12, 80100 Joensuu')

export const company = {
  street: 'Salpakatu 12 B',
  postal: '80100 Joensuu',
  facebook: 'https://www.facebook.com/profile.php?id=100057230067134',
  messenger: 'https://m.me/100057230067134',
  /** Google Business Profile (place id) */
  google: `https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`,
  googleReviews: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${Q}&destination_place_id=${PLACE_ID}`,
  mapEmbed: `https://maps.google.com/maps?q=${Q}&z=15&output=embed`,
  /** Registered in the Trade Register 24.1.2000 (YTJ via Finder). */
  since: 2000,
  checked: '7.12.2026',
} as const

/** The owner's own service list (Facebook page introduction), word for word. */
export const ownWords = [
  'Henkilö-, paketti- ja kuorma-autojen ulko- ja sisäpesut, kiillotukset, vahaukset.',
  'Veneiden ulko- ja sisäpesut.',
  'Moottoripyörien pesut ja kiillotukset.',
] as const

export const ratings = {
  google: { score: '4,7', count: 3, url: company.googleReviews },
  facebook: { share: '100 %', count: 5, url: company.facebook },
} as const

export interface Review {
  name: string
  source: 'Google' | 'Facebook'
  /** Stars for Google reviews; Facebook recommendations have none. */
  stars?: number
  when: string
  text: string
}

/** Verbatim, original Finnish. Only reviews with text; names shortened per Prompt §6. */
export const reviews: readonly Review[] = [
  { name: 'Niko M.', source: 'Facebook', when: '2017', text: 'Erittäin laadukasta jälkeä ja monipuolista palvelua.' },
  { name: 'Kari S.', source: 'Google', stars: 5, when: 'elokuu 2022', text: 'Puhdas auto, parempi mieli.' },
  { name: 'Eeva-Leena L.', source: 'Facebook', when: '2020', text: 'hyvä työn ja palvelun laatu👍' },
]
