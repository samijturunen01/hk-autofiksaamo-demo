/**
 * Vehicle types and the work gallery. Every photo is HK Autofiksaamo's own (Facebook page), plates
 * blurred. Quotes are the company's own Facebook post texts (docs/CONTENT_SOURCES.md), shortened
 * only by leaving out a customer's first name.
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export type Category = 'autot' | 'iso' | 'veneet' | 'moottoripyorat' | 'klassikot'

export const categories: readonly { id: Category; label: string }[] = [
  { id: 'autot', label: 'Henkilö- ja pakettiautot' },
  { id: 'iso', label: 'Kuorma- ja linja-autot' },
  { id: 'veneet', label: 'Veneet' },
  { id: 'moottoripyorat', label: 'Moottoripyörät' },
  { id: 'klassikot', label: 'Museo- ja harrasteautot' },
]

export interface WorkPhoto {
  image: ImageName
  category: Category
  title: string
  alt: string
}

export const work: readonly WorkPhoto[] = [
  { image: 'mersu-edesta', category: 'autot', title: 'Mercedes-Benz C-sarjan coupé hallissa', alt: 'Sininen Mercedes-Benz coupé edestä kuvattuna hallissa, kiiltävällä konepellillä hallin valojen heijastukset' },
  { image: 'corvette-sivusta', category: 'klassikot', title: 'Corvette Sting Ray -63', alt: 'Musta avoin Corvette Sting Ray vuodelta 1963 sivusta, kiillotettu pinta hohtaa auringossa' },
  { image: 'linja-auto', category: 'iso', title: 'Linja-auto pestynä ja kiillotettuna', alt: 'Keltainen Jonckheere-linja-auto edestä HK Autofiksaamon pihalla' },
  { image: 'fairline-vene', category: 'veneet', title: 'Fairline-moottorivene trailerilla', alt: 'Valkoinen Fairline-moottorivene trailerilla pihalla aurinkoisena päivänä' },
  { image: 'civic-type-r', category: 'autot', title: 'Honda Civic Type R', alt: 'Punainen Honda Civic Type R sivusta hallin ovien edessä' },
  { image: 'honda-nc700x', category: 'moottoripyorat', title: 'Honda kesäkondikseen', alt: 'Punamusta Honda NC700X -moottoripyörä hallin seinän edessä' },
  { image: 'corvette-kiilto', category: 'klassikot', title: 'Peilikiiltoa', alt: 'Kiillotetun mustan Corvetten takaosa, pinnassa pilvet heijastuvat kuin peilistä' },
  { image: 'veneen-kiillotus', category: 'veneet', title: 'Veneen kiillotus hallissa', alt: 'Työntekijä kiillottaa trailerilla olevan veneen kylkeä hallissa' },
  { image: 'linja-auto-hallissa', category: 'iso', title: 'Linja-auto hallissa', alt: 'Keltaisen linja-auton kiiltävä kylki HK Autofiksaamon hallissa' },
  { image: 'audi-a5', category: 'autot', title: 'Audi A5 Sportback', alt: 'Musta Audi A5 Sportback hallin edessä, kiiltävässä pinnassa heijastuvat pilvet' },
  { image: 'moottoripyorat', category: 'moottoripyorat', title: 'Moottoripyörät uuteen kiiltoon', alt: 'Kaksi mustaa moottoripyörää hallissa, kiiltävät tankit ja laukut' },
  { image: 'corvette-halli', category: 'klassikot', title: 'Corvette hallin edessä', alt: 'Musta Corvette Sting Ray HK Autofiksaamon hallin edessä, taustalla yrityksen kyltti' },
  { image: 'mersu-sivusta', category: 'autot', title: 'Kiiltoa kylkeen', alt: 'Sininen Mercedes-Benz coupé viistosti edestä hallissa' },
  { image: 'veneen-pesu', category: 'veneet', title: 'Veneen pesu', alt: 'Moottorivene trailerilla pestävänä hallissa, pesijä veneen keulassa' },
  { image: 'linja-auto-pesu', category: 'iso', title: 'Linja-auton pesu', alt: 'Linja-auton kylki ja renkaat hallissa pesun aikana' },
  { image: 'chevrolet', category: 'autot', title: 'Chevrolet Suburban', alt: 'Tummanvihreä Chevrolet Suburban hallin edessä keväisenä päivänä' },
  { image: 'corvette-hardtop', category: 'klassikot', title: 'Corvetten katto kuosiin', alt: 'Corvetten irtokattoa kiillotetaan, pinnassa kiillotusainetta' },
  { image: 'civic-vanne', category: 'autot', title: 'Yksityiskohdat kuntoon', alt: 'Honda Civic Type R:n musta vanne ja punainen jarrusatula lähikuvassa' },
]

export interface VehicleGroup {
  id: Category
  title: string
  lead: string
  points: readonly string[]
  /** The company's own post text, verbatim. */
  quote?: { text: string; date: string }
  photos: readonly ImageName[]
}

export const vehicles: readonly VehicleGroup[] = [
  {
    id: 'autot',
    title: 'Henkilö- ja pakettiautot',
    lead: 'Arkiautosta urheiluautoon ja firman pakettiautoon. Ulko- ja sisäpesu, kiillotus, vahaus ja pinnoitus.',
    points: ['Ulko- ja sisäpesut', 'Kiillotus ja vahaus', 'Pinnoitus', 'Yritysten pakettiautot'],
    quote: { text: 'Taas kiiltää', date: 'marraskuu 2016' },
    photos: ['mersu-edesta', 'audi-a5', 'civic-type-r'],
  },
  {
    id: 'iso',
    title: 'Kuorma- ja linja-autot',
    lead: 'Isokin kalusto mahtuu halliin. Kuorma-autojen pesut, kiillotukset ja vahaukset – ja linja-autonkin olemme kiillottaneet.',
    points: ['Kuorma-autojen ulko- ja sisäpesut', 'Kiillotukset ja vahaukset', 'Pinnoitus (Stardust PCS2)', 'Linja-autot'],
    quote: { text: 'Parin päivän intensiivinen myllytys urakka oli tään linjuriauton kanssa', date: 'syyskuu 2017' },
    photos: ['linja-auto', 'linja-auto-hallissa', 'linja-auto-pesu'],
  },
  {
    id: 'veneet',
    title: 'Veneet',
    lead: 'Veneen ulko- ja sisäpesu ennen kesää tai ennen talvisäilytystä. Vene tuodaan trailerilla halliin.',
    points: ['Veneiden ulko- ja sisäpesut', 'Kiillotus', 'Keväällä kiireisintä – sovi aika ajoissa'],
    quote: { text: 'Kesä tulossa, veneiden pesut ja kiillotukset kiivaimmillaan.', date: 'huhtikuu 2016' },
    photos: ['fairline-vene', 'veneen-kiillotus', 'veneen-pesu'],
  },
  {
    id: 'moottoripyorat',
    title: 'Moottoripyörät',
    lead: 'Moottoripyörän pesu ja kiillotus kauden alkuun – tai ennen kuin pyörä menee talveksi talliin.',
    points: ['Moottoripyörien pesut', 'Kiillotukset', 'Tankki, lokasuojat ja laukut kiiltämään'],
    quote: { text: 'Myös moottoripyörät saadaan uuteen kiiltoon', date: 'helmikuu 2017' },
    photos: ['honda-nc700x', 'moottoripyorat'],
  },
  {
    id: 'klassikot',
    title: 'Museo- ja harrasteautot',
    lead: 'Vanhan auton maalipinta ansaitsee huolellisen käsittelyn. Corvette Sting Ray -63 sai meillä kiillon pintaansa – irtokattoa myöten.',
    points: ['Kiillotus ja vahaus', 'Irtokatot ja yksityiskohdat', 'Huolellinen käsittely'],
    quote: { text: 'Corvette Sting Ray -63 sai kiillon pintaansa', date: 'elokuu 2017' },
    photos: ['corvette-sivusta', 'corvette-kiilto', 'corvette-hardtop'],
  },
]
