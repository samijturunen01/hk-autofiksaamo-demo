/**
 * "Kysy hintaa tai sovi aika" – the contact page form. Logic, validation, accessibility and the
 * demo/live transport come from core/forms (useForm); this file is the design. Vehicle and service
 * chips, the model and a note, then name and phone (email optional). A service can be preselected
 * with ?palvelu=<value> (links from the service pages).
 */
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { inquiryForm, serviceOptions } from '../forms'
import { Arrow } from './ui'

const hints: Record<string, string> = {
  malli: 'Esim. Toyota Avensis 2015, Volvo FH tai Buster-vene',
  message: 'Esim. ulko- ja sisäpesu ennen myyntiä, tai kiillotus ja vahaus keväällä',
}

const errorClass = 'mt-2 text-[0.98rem] font-bold text-alert'

function Label({ field, htmlFor }: { field: FieldSpec; htmlFor?: string }) {
  const Tag = htmlFor ? 'label' : 'span'
  return (
    <Tag htmlFor={htmlFor} className="text-[1.05rem] font-bold">
      {field.label}
      {field.required ? <span aria-hidden="true"> *</span> : <span className="ml-2 text-[0.95rem] font-normal text-steel">(vapaaehtoinen)</span>}
    </Tag>
  )
}

function Chips({ form, field, cols = 'min-[420px]:grid-cols-2 xl:grid-cols-3' }: { form: FormController; field: FieldSpec; cols?: string }) {
  return (
    <fieldset>
      <legend className="mb-3">
        <Label field={field} />
        {field.required ? <span className="sr-only"> (pakollinen)</span> : null}
      </legend>
      <div className={`grid grid-cols-1 gap-2.5 ${cols}`}>
        {field.options?.map((o) => (
          <label
            key={o.value}
            className="flex min-h-12 items-center gap-3 rounded-md border-2 border-line bg-white px-3.5 py-2.5 leading-snug font-bold transition-colors hover:border-shadow has-[:checked]:border-blue has-[:checked]:bg-blue has-[:checked]:text-white"
          >
            <input {...form.option(field.name, o.value)} className="chip-check" />
            {o.label}
          </label>
        ))}
      </div>
      <FieldError form={form} name={field.name} className={errorClass} />
    </fieldset>
  )
}

function TextField({ form, field, wide }: { form: FormController; field: FieldSpec; wide?: boolean }) {
  const props = form.input(field.name)
  const hint = hints[field.name]
  const hintId = `${props.id}-hint`
  const describedBy = [hint ? hintId : null, props['aria-describedby']].filter(Boolean).join(' ') || undefined
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <Label field={field} htmlFor={props.id} />
      {hint ? (
        <p id={hintId} className="mt-1 text-[0.95rem] text-steel">
          {hint}
        </p>
      ) : null}
      {field.type === 'textarea' ? <textarea {...props} aria-describedby={describedBy} rows={3} className="field" /> : <input {...props} aria-describedby={describedBy} className="field" />}
      <FieldError form={form} name={field.name} className={errorClass} />
    </div>
  )
}

/**
 * Reads ?palvelu= after hydration (the prerendered HTML has no query) and remounts the form with
 * that service preselected – a preset is not a form start, so nothing is tracked or loaded for it.
 */
export function InquiryForm({ headingId }: { headingId: string }) {
  const { search } = useLocation()
  const [preset, setPreset] = useState('')
  useEffect(() => {
    const wanted = new URLSearchParams(search).get('palvelu') ?? ''
    // Reading the URL is only possible in the browser, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreset(serviceOptions.some((o) => o.value === wanted) ? wanted : '')
  }, [search])
  return <InquiryFormInner key={preset || 'none'} headingId={headingId} preset={preset} />
}

function InquiryFormInner({ headingId, preset }: { headingId: string; preset: string }) {
  const form = useForm(inquiryForm, { initialValues: preset ? { palvelu: preset } : undefined })
  const f = (name: string) => form.visibleFields.find((x) => x.name === name)!

  return (
    <form {...form.formProps} aria-labelledby={headingId} className="min-w-0 space-y-8">
      <ErrorSummary
        form={form}
        heading="Tarkista nämä kohdat:"
        className="rounded-md border-2 border-alert bg-white p-5 [&_a]:font-bold [&_a]:text-alert [&_a]:underline [&_li]:mt-1 [&_p]:text-lg [&_p]:font-bold [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
      />
      <p className="text-[0.95rem] text-steel">Tähdellä (*) merkityt kohdat ovat pakollisia.</p>
      <Chips form={form} field={f('ajoneuvo')} />
      <Chips form={form} field={f('palvelu')} cols="min-[420px]:grid-cols-2" />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField form={form} field={f('malli')} wide />
        <TextField form={form} field={f('message')} wide />
        <TextField form={form} field={f('name')} />
        <TextField form={form} field={f('phone')} />
        <TextField form={form} field={f('email')} wide />
      </div>
      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button {...form.submitProps} className="btn btn-blue disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä kysely'}
          <Arrow />
        </button>
        <p className="text-[0.98rem] text-steel">
          Nopeimmin puhelimella:{' '}
          <PhoneLink phone={site.business.phone} location="form" className="text-link font-bold whitespace-nowrap text-ink" />
        </p>
      </div>
      <FormStatusMessage form={form} className="empty:hidden rounded-md border-2 border-blue bg-sign p-5 font-bold text-ink" />
      {form.status.type === 'error' ? (
        <p className="text-[0.98rem] text-steel">
          Voit aina soittaa <PhoneLink phone={site.business.phone} location="form_error" className="text-link font-bold whitespace-nowrap" /> tai lähettää sähköpostia{' '}
          <EmailLink email={site.business.email} location="form_error" className="text-link font-bold break-all" />.
        </p>
      ) : null}
    </form>
  )
}
