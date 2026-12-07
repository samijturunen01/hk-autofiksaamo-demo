/**
 * HK Autofiksaamo – route registry (Apollo). Pure data: Playwright and Node load this file too
 * (registry-purity.test.ts).
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { generalFaq, services } from './data/services'

const descriptions: Record<string, string> = {
  pesut: 'Henkilö-, paketti- ja kuorma-autojen, veneiden ja moottoripyörien ulko- ja sisäpesut HK Autofiksaamon hallissa Joensuun Salpakadulla. Soita 050 566 1436.',
  'kiillotus-ja-vahaus': 'Autojen, moottoripyörien ja veneiden kiillotus ja vahaus Joensuussa – linja-autoista Corvette Sting Rayhin. Kysy hinta: 050 566 1436.',
  pinnoitus: 'Keraaminen pinnoitus kiillotetulle pinnalle Joensuussa. HK Autofiksaamo on pinnoittanut kalustoa Stardust PCS2 -pinnoitteella. Kysy lisää.',
}

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: `service-${s.id}`,
  path: `/palvelut/${s.slug}`,
  title: s.title,
  breadcrumbLabel: s.name,
  description: descriptions[s.slug],
  jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: s.title, description: s.summary, url, siteUrl, areaServed: site.business.areaServed }), faqJsonLd(s.faq)],
}))

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Autojen pesut, kiillotukset ja vahaukset Joensuussa',
      description:
        'HK Autofiksaamo, Salpakatu 12 B, Joensuu: henkilö-, paketti- ja kuorma-autojen ulko- ja sisäpesut, kiillotukset ja vahaukset sekä veneiden ja moottoripyörien pesut. Soita 050 566 1436.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – pesut, kiillotus, vahaus ja pinnoitus',
      description: 'HK Autofiksaamon palvelut Joensuussa: ulko- ja sisäpesut, kiillotus ja vahaus sekä keraaminen pinnoitus autoille, veneille ja moottoripyörille.',
      nav: { label: 'Palvelut', order: 10 },
    },
    ...serviceRoutes,
    {
      id: 'vehicles',
      path: '/ajoneuvot',
      title: 'Henkilöautosta linja-autoon – ajoneuvot, joita käsittelemme',
      description:
        'HK Autofiksaamo pesee, kiillottaa ja vahaa henkilö- ja pakettiautot, kuorma- ja linja-autot, veneet, moottoripyörät sekä museo- ja harrasteautot Joensuussa.',
      nav: { label: 'Ajoneuvot', order: 20 },
    },
    {
      id: 'work',
      path: '/tyonaytteet',
      title: 'Työnäytteet – kiiltoa Salpakadulta',
      description: 'Kuvia HK Autofiksaamon töistä: kiillotettuja autoja, linja-auto, Corvette Sting Ray -63, veneitä ja moottoripyöriä. Kaikki kuvat ovat yrityksen omia.',
      nav: { label: 'Työnäytteet', order: 30 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja hintakysely',
      description: 'Ota yhteyttä HK Autofiksaamoon: puh. 050 566 1436, hk.autofiksaamo@saunalahti.fi, Salpakatu 12 B, 80100 Joensuu. Kysy hinta tai sovi aika.',
      nav: { label: 'Yhteystiedot', order: 40 },
      jsonLd: () => [faqJsonLd(generalFaq)],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description: 'HK Autofiksaamon verkkosivuston tietosuojaseloste: mitä tietoja hintakyselylomake käsittelee ja miten karttaupotus toimii.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai soita HK Autofiksaamoon numeroon 050 566 1436.',
    },
  ],
  site,
)
