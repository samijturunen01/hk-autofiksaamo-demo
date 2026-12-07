/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * STARTER DEFAULT: mirrors the Hermes simple contact form (src/core/forms/presets.ts →
 * contactForm). The unit test apps-script/site-sync.test.ts fails if these fields drift from
 * the frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'inquiry',
  name: 'HK Autofiksaamo',
  senderName: 'HK Autofiksaamon hintakysely',
  subjectPrefix: 'Uusi hintakysely verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#4084DB',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    { key: 'ajoneuvo', label: 'Ajoneuvo', required: true, max: 200, options: { henkiloauto: 'Henkilöauto', pakettiauto: 'Pakettiauto', 'kuorma-auto': 'Kuorma- tai linja-auto', vene: 'Vene', moottoripyora: 'Moottoripyörä', muu: 'Muu ajoneuvo' } },
    { key: 'palvelu', label: 'Palvelu', required: true, max: 200, options: { pesu: 'Pesu (ulko / sisä)', kiillotus: 'Kiillotus ja vahaus', pinnoitus: 'Pinnoitus', 'en-tieda': 'En osaa sanoa' } },
    { key: 'malli', label: 'Merkki ja malli', max: 100 },
    { key: 'message', label: 'Lisätiedot', max: 2000, type: 'long' },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
  ],
}
