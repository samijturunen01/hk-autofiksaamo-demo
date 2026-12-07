# Conversion measurement – HK Autofiksaamo

No analytics, pixels or tracking cookies are active in the demo. The code already calls `track()` (a
no-op in demo builds) at the events below, so an approved, consent-based tool can be connected later
(`src/core/analytics`). No personal data is sent in events.

## Primary metric

Qualified contacts per month = phone calls from the site (`phone_click`, verified against the call log)
+ inquiry forms sent (`form_submit_success`).

## Events

| Event | Where | Meaning |
|---|---|---|
| `phone_click` | header, hero, sticky bar, service pages, closing CTA, contact, form | micro-conversion (call started) |
| `email_click` | footer, contact, form error | micro-conversion |
| `cta_click` (`kysy_hintaa`, `messenger`, gallery filter) | CTAs | intent |
| `form_start` / `form_validation_error` / `form_submit_success` | contact form | funnel |
| `service_interest` | home service selector | interest per service |
| `directions_click` | home, contact | visit intent |
| `map_load` | contact (click-to-load map) | visit intent |

Calls and forms are inquiries, not sales. Confirmed bookings and revenue can only be measured by the
company (e.g. asking new customers how they found HK Autofiksaamo).

## Baseline

No website exists, so there is no web baseline. No lab speed baseline was measured for the demo.
Useful baselines before launch: Google Business Profile insights (calls, direction requests) and the
number of Facebook messages per month.

## Implementation requirements (production)

- Choose a tool (GA4 via the starter's consent-gated provider, or a privacy-friendly alternative).
- Consent banner only if the chosen tool needs it; update the privacy notice.
- Google Business Profile: claim/verify, add hours, photos, description and the website link.

## Future optimisation (test with real data)

Hero headline wording, "Kysy hintaa" vs. "Pyydä hinta", form length, sticky bar on phones, publishing
price ranges.
