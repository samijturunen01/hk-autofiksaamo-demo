/**
 * Services – only what the company itself lists (Facebook introduction, the Autoglym sign on the
 * hall: "Pesut, vahaukset, kiillotukset, sisäpesut") and what its own posts show (Stardust PCS2
 * coating 26.8.2022). Sources: docs/CONTENT_SOURCES.md. No prices exist anywhere: the pages explain
 * what affects the price and ask the visitor to call or send a request.
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export interface Faq {
  question: string
  answer: string
}

export interface Service {
  id: string
  slug: string
  /** Short name (tabs, navigation, breadcrumbs). */
  name: string
  /** Page title / H1. */
  title: string
  summary: string
  /** Tab list bullets. */
  jobs: readonly string[]
  need: { title: string; text: string }
  includes: readonly { title: string; text: string }[]
  forWhom: readonly string[]
  priceFactors: readonly string[]
  proof: { image: ImageName; alt: string; caption: string }[]
  proofTitle: string
  image: ImageName
  imageAlt: string
  faq: readonly Faq[]
  /** Value of the form's "palvelu" field preselected from this page. */
  formValue: string
}

export const services: readonly Service[] = [
  {
    id: 'pesut',
    slug: 'pesut',
    name: 'Pesut',
    title: 'Ulko- ja sisäpesut Joensuussa',
    summary:
      'Ulko- ja sisäpesut henkilö-, paketti- ja kuorma-autoille, veneille ja moottoripyörille. Pestään omassa hallissa Salpakadulla – sinne mahtuu isompikin kalusto.',
    jobs: ['Ulkopesu', 'Sisäpesu ja imurointi', 'Henkilö- ja pakettiautot', 'Kuorma- ja linja-autot', 'Veneet', 'Moottoripyörät'],
    need: {
      title: 'Kun tavallinen pikapesu ei riitä',
      text: 'Talven suola ja hiekka, kesän siitepöly ja hyönteiset, työajon kura ja sisätilojen arjen jäljet – ne eivät lähde ohimennen. Meillä ajoneuvo pestään hallissa rauhassa, ulkoa ja haluttaessa myös sisältä.',
    },
    includes: [
      { title: 'Ulkopesu', text: 'Kori, ikkunat, vanteet ja helmat puhtaaksi. Sama palvelu henkilöautolle, pakettiautolle, kuorma-autolle, veneelle ja moottoripyörälle.' },
      { title: 'Sisäpesu', text: 'Imurointi ja sisäpintojen puhdistus, jotta autossa on taas mukava istua. Kerro, mihin haluat meidän keskittyvän.' },
      { title: 'Iso kalusto', text: 'Hallissa on pesty ja kiillotettu myös linja-autoja ja kuorma-autoja. Soita, niin sovitaan isommalle ajoneuvolle sopiva aika.' },
    ],
    forWhom: ['Yksityisautoilijalle, joka haluaa auton kerralla kuntoon', 'Yritykselle, jonka paketti- tai kuorma-auto on firman käyntikortti', 'Veneilijälle ennen vesillelaskua ja nostoa', 'Motoristille kauden alkuun ja loppuun'],
    priceFactors: ['Ajoneuvon koko (henkilöautosta linja-autoon)', 'Pestäänkö ulkoa, sisältä vai molemmat', 'Kuinka likainen ajoneuvo on'],
    proof: [
      { image: 'linja-auto-pesu', alt: 'Keltainen linja-auto pestävänä HK Autofiksaamon hallissa, lattialla pesuletkuja', caption: 'Linja-auto pesussa omassa hallissa' },
      { image: 'veneen-pesu', alt: 'Moottorivene trailerilla pestävänä hallissa, pesijä työssä veneen keulassa', caption: 'Veneen pesu ennen kesää' },
    ],
    proofTitle: 'Tältä se näyttää',
    image: 'linja-auto-pesu',
    imageAlt: 'Keltainen linja-auto pestävänä HK Autofiksaamon hallissa',
    faq: [
      { question: 'Pestäänkö myös kuorma- ja linja-autot?', answer: 'Pestään. Henkilö-, paketti- ja kuorma-autojen pesut kuuluvat palveluihimme, ja hallissa on pesty myös linja-autoja. Soita, niin sovitaan isommalle ajoneuvolle sopiva aika.' },
      { question: 'Pestäänkö auto myös sisältä?', answer: 'Pestään. Sisäpesu ja imurointi kuuluvat palveluihin. Kerro tilatessa, haluatko ulko- vai sisäpesun vai molemmat.' },
      { question: 'Paljonko pesu maksaa?', answer: 'Hinta riippuu ajoneuvon koosta, siitä pestäänkö ulkoa, sisältä vai molemmilta ja kuinka likainen ajoneuvo on. Soita tai lähetä viesti, niin kerromme hinnan sinun ajoneuvollesi.' },
    ],
    formValue: 'pesu',
  },
  {
    id: 'kiillotus',
    slug: 'kiillotus-ja-vahaus',
    name: 'Kiillotus ja vahaus',
    title: 'Kiillotus ja vahaus – kiilto takaisin pintaan',
    summary:
      'Kiillotus palauttaa maalipinnan syvyyden ja kiillon, vahaus suojaa sen. Kiillotamme ja vahaamme autot, moottoripyörät ja veneet – linja-autoista museoautoihin.',
    jobs: ['Kiillotus', 'Vahaus', 'Moottoripyörät', 'Veneet', 'Museo- ja harrasteautot', 'Linja- ja kuorma-autot'],
    need: {
      title: 'Kun maalipinta on menettänyt kiiltonsa',
      text: 'Pesut, auringonvalo ja vuodet himmentävät maalipintaa vähitellen. Kiillotuksella pinta saadaan taas heijastamaan, ja vahaus suojaa lopputulosta. Sama koskee veneen kylkeä ja moottoripyörän tankkia.',
    },
    includes: [
      { title: 'Kiillotus', text: 'Himmeä ja väsynyt pinta saa takaisin syvyytensä. Linja-auton kanssa urakka oli parin päivän intensiivinen myllytys – pienempi ajoneuvo valmistuu nopeammin.' },
      { title: 'Vahaus', text: 'Vaha suojaa kiillotetun pinnan ja helpottaa seuraavia pesuja. Hyvä tapa valmistaa auto talveen tai kesään.' },
      { title: 'Erikoisemmat kohteet', text: 'Corvette Sting Ray -63, Honda-moottoripyörät ja veneet ovat saaneet meillä kiillon pintaansa. Kysy rohkeasti myös omasta erikoisuudestasi.' },
    ],
    forWhom: ['Autoaan myyvälle – kiiltävä auto näyttää paremmalta myynti-ilmoituksessa', 'Harraste- ja museoautoilijalle', 'Motoristille kesän alkuun', 'Veneilijälle ja yrityksille, joiden kaluston on näytettävä siistiltä'],
    priceFactors: ['Ajoneuvon koko', 'Maalipinnan kunto', 'Kiillotus, vahaus vai molemmat'],
    proof: [
      { image: 'corvette-kiilto', alt: 'Mustan Corvette Sting Rayn takaosa, jonka kiillotetussa pinnassa pilvet heijastuvat kuin peilistä', caption: 'Corvette Sting Ray -63 sai kiillon pintaansa' },
      { image: 'corvette-hardtop', alt: 'Corvetten irtokattoa kiillotetaan hallissa, pinnassa vielä kiillotusainetta', caption: 'Kesken: Corvetten katto kuosiin' },
      { image: 'linja-auto-hallissa', alt: 'Keltaisen linja-auton kylki kiillotettuna hallissa', caption: 'Linja-auto – parin päivän urakka' },
    ],
    proofTitle: 'Tältä se näyttää',
    image: 'corvette-kiilto',
    imageAlt: 'Kiillotetun mustan Corvetten pinnassa heijastuvat pilvet',
    faq: [
      { question: 'Mitä kiillotus ja vahaus maksavat?', answer: 'Hinta riippuu ajoneuvon koosta, maalipinnan kunnosta ja siitä, kiillotetaanko, vahataanko vai tehdäänkö molemmat. Kerro ajoneuvo ja toive, niin saat hinnan.' },
      { question: 'Kiillotatteko moottoripyöriä ja veneitä?', answer: 'Kiillotamme. Moottoripyörien pesut ja kiillotukset kuuluvat palveluihimme, ja veneet ovat keväisin tuttu näky hallissa.' },
      { question: 'Kauanko kiillotus kestää?', answer: 'Se riippuu ajoneuvosta ja pinnan kunnosta. Linja-auto oli parin päivän urakka, henkilöauto valmistuu nopeammin. Kysy arvio, kun sovit ajan.' },
    ],
    formValue: 'kiillotus',
  },
  {
    id: 'pinnoitus',
    slug: 'pinnoitus',
    name: 'Pinnoitus',
    title: 'Keraaminen pinnoitus – suoja kiillotetulle pinnalle',
    summary:
      'Pinnoite suojaa kiillotetun maalipinnan pidempään kuin vaha. HK Autofiksaamo on kiillottanut ja pinnoittanut kalustoa Stardust PCS2 -pinnoitteella.',
    jobs: ['Kiillotus ennen pinnoitusta', 'Stardust PCS2 -pinnoite', 'Henkilöautot', 'Kuorma-autot'],
    need: {
      title: 'Kun haluat kiillon pysyvän',
      text: 'Kiillotettu pinta on hienoimmillaan heti työn jälkeen. Pinnoite on kiillotetun pinnan päälle levitettävä suojakerros, joka pitää pinnan pidempään siistinä ja helpottaa pesuja.',
    },
    includes: [
      { title: 'Ensin kiillotus', text: 'Pinnoite levitetään puhtaalle, kiillotetulle pinnalle. Siksi pinnoitus ja kiillotus kulkevat käsi kädessä.' },
      { title: 'Stardust PCS2', text: 'Stardustin mukaan PCS2-pinnoite suojaa ajoneuvoa oikein hoidettuna jopa kaksi vuotta.' },
      { title: 'Myös kuorma-autoille', text: 'Stardust esitteli elokuussa 2022 kuorma-auton, jonka HK Autofiksaamo Joensuusta kiillotti ja pinnoitti.' },
    ],
    forWhom: ['Uuden tai juuri kiillotetun auton omistajalle', 'Kuljetusyritykselle, jonka kaluston halutaan pysyvän edustavana', 'Sille, joka haluaa helpommat pesut'],
    priceFactors: ['Ajoneuvon koko', 'Tarvittavan kiillotuksen määrä', 'Pinnoitettavat pinnat'],
    proof: [
      { image: 'mersu-takaa', alt: 'Sininen Mercedes-Benz coupé hallissa, kiiltävässä pinnassa heijastuvat hallin valot', caption: 'Kiillotettu Mercedes-Benz hallissamme' },
    ],
    proofTitle: 'Kiiltoa omasta hallista',
    image: 'mersu-takaa',
    imageAlt: 'Sinisen Mercedes-Benz coupén kiiltävässä pinnassa heijastuvat hallin valot',
    faq: [
      { question: 'Mitä pinnoitteen kanssa pitää huomioida?', answer: 'Pinnoite kestää parhaiten, kun autoa pestään säännöllisesti ja hellävaraisesti. Kysy hoito-ohjeet, kun haet auton.' },
      { question: 'Mitä pinnoitus maksaa?', answer: 'Hinta riippuu ajoneuvon koosta ja siitä, kuinka paljon pintaa pitää kiillottaa ennen pinnoitusta. Kysy hinta puhelimella tai lomakkeella.' },
    ],
    formValue: 'pinnoitus',
  },
]

export const generalFaq: readonly Faq[] = [
  { question: 'Miten varaan ajan?', answer: 'Soita numeroon 050 566 1436 tai lähetä viesti lomakkeella, sähköpostilla tai Facebookin Messengerissä. Sovitaan sinulle sopiva aika tuoda ajoneuvo Salpakadulle.' },
  { question: 'Mitä palvelut maksavat?', answer: 'Hinta riippuu ajoneuvon koosta, kunnosta ja valitusta palvelusta. Kerro ajoneuvo ja mitä haluat tehtävän, niin kerromme hinnan etukäteen.' },
  { question: 'Mitä ajoneuvoja käsittelette?', answer: 'Henkilö-, paketti- ja kuorma-autoja, veneitä ja moottoripyöriä. Hallissa on käsitelty myös linja-autoja ja museoautoja.' },
  { question: 'Missä olette?', answer: 'Salpakatu 12 B, 80100 Joensuu. Hallin oven yllä on HK Autofiksaamon ja Autoglymin kyltti.' },
]
