/**
 * HK Autofiksaamo – form registry. One form: "Kysy hintaa tai sovi aika" on the contact page.
 * Vehicle + service chips, the model and a short note, name and phone (email optional): the
 * company works by phone (Facebook and Google list the mobile number first). apps-script/Site.js
 * mirrors these fields (apps-script/site-sync.test.ts).
 */
import type { FormSpec } from './core/forms/types'

export const vehicleOptions = [
  { value: 'henkiloauto', label: 'Henkilöauto' },
  { value: 'pakettiauto', label: 'Pakettiauto' },
  { value: 'kuorma-auto', label: 'Kuorma- tai linja-auto' },
  { value: 'vene', label: 'Vene' },
  { value: 'moottoripyora', label: 'Moottoripyörä' },
  { value: 'muu', label: 'Muu ajoneuvo' },
] as const

export const serviceOptions = [
  { value: 'pesu', label: 'Pesu (ulko / sisä)' },
  { value: 'kiillotus', label: 'Kiillotus ja vahaus' },
  { value: 'pinnoitus', label: 'Pinnoitus' },
  { value: 'en-tieda', label: 'En osaa sanoa' },
] as const

export const inquiryForm: FormSpec = {
  id: 'inquiry',
  fields: [
    { name: 'ajoneuvo', label: 'Mikä ajoneuvo?', type: 'radio', required: true, options: vehicleOptions, messages: { required: 'Valitse ajoneuvo – tai ”Muu ajoneuvo”.' } },
    { name: 'palvelu', label: 'Mitä haluat tehtävän?', type: 'radio', required: true, options: serviceOptions, messages: { required: 'Valitse palvelu – tai ”En osaa sanoa”.' } },
    { name: 'malli', label: 'Merkki ja malli', type: 'text', maxLength: 100 },
    { name: 'message', label: 'Lisätiedot', type: 'textarea', maxLength: 2000 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel', messages: { required: 'Anna puhelinnumero, jotta voimme soittaa takaisin.' } },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  inquiry: inquiryForm,
}
