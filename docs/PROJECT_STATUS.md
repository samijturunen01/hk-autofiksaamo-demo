# PROJECT STATUS – HK Autofiksaamo

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | HK Autofiksaamo (toiminimi, Y-tunnus 1567844-7), Salpakatu 12 B, 80100 Joensuu |
| Original website | none – new website (research: Facebook, Google Business Profile, YTJ via Finder/Fonecta) |
| Package | Apollo (multi-page) |
| Languages | fi |
| Mode | demo (noindex, footer "Konseptidemo", demo form) |
| Repository | `samijturunen01/hk-autofiksaamo-demo` |
| Live demo | https://samijturunen01.github.io/hk-autofiksaamo-demo/ |
| Starter | Hades Design Technical Starter v2.4.1, initialised 2026-12-07 |

## Project-specific requirements and user instructions

- "Read Prompt.md and follow all its instructions. Target company: HK Autofiksaamo, Salpakatu 12B, Joensuu.
  Existing website: None. Build the Apollo package."
- Do not confuse with **bCare Autofiksaamo** (Voimatie 16, autofiksaamo.com) – a different company. A test
  checks that `dist/` never mentions it.

## Conversion strategy

Details: `docs/CONVERSION_STRATEGY.md`. Primary goal: **phone call** (050 566 1436) to agree on a time and
price. Secondary: price inquiry form (`/yhteystiedot#lomake`, service preselect `?palvelu=`), Messenger,
directions. No hours and no prices exist anywhere, so the site explains price factors and asks to call.

## Brand kit

- **Logo:** no logo file exists. The authentic logo is the company's own sign on the hall: "HK" in a
  heavy blue brush italic with a grey extrusion shadow, "Autofiksaamo" in a blue brush-script italic, on
  white. Source: Facebook profile photo (1147×2048), enlarged 2× with Real-ESRGAN, perspective-corrected
  (`source-assets/brand/warp.cjs`, corners 18,338 / 1500,662 / 1500,898 / 18,644 →
  `source-assets/brand/kyltti-oikaistu-2x.png`) and traced with potrace
  (`source-assets/brand/trace-logo2.mjs`, `trace-mark.mjs`) → `public/brand/logo.svg`,
  `logo-white.svg`, `hk-mark.svg`. Compared with the original: letter shapes, counters (o, a), the HK
  shadow offset and the italic angle match. The sign's phone line ("puh. 050 566 1436") is signage, not
  part of the logo, and is left out.
- **Logo colours** (measured with `npm run brand:colors` from `source-assets/brand/kyltti-oikaistu.png`):
  lettering **#4084DB** (HK region; wordmark #4887D8), extrusion shadow **#8D9DB3**, sign plate in
  daylight #E0EAF3.
- **Colour tokens** (`src/styles/index.css`):
  - `logo` #4084DB – logo blue: H1 slogan, accents, rules, stars (large text / graphics only on light, 3.8:1).
  - `shadow` #8D9DB3 – the HK extrusion shadow: every hard offset shadow (photo frames, buttons, rules).
  - `blue` #1E5FB5 – derived darker logo blue for text and buttons on light (6.25:1 with white).
  - `blue-deep` #123F7E – derived, hover.
  - `blue-mist` #8DB8F0 – derived lighter logo blue for text on dark (8.8:1 on night).
  - `sign` #E0EAF3 – the sign plate measured in daylight: tinted surfaces, slanted background bands.
  - `frame` #581F21 – red door frames of the hall (measured from the profile photo): footer top border.
  - `paper` #F4F7FB, `ink` #14213A, `steel` #46536A, `line` #CFD9E6, `night` #0D1626, `night-2` #15233A –
    neutrals tinted toward the logo blue.
- **Light base**: the logo is designed for a white sign → light site; dark sections (vehicles, footer)
  only for contrast.
- **Fonts:** Archivo Variable (OFL). Display: italic, weight 800, width 112 – echoes the heavy slanted
  "HK" and the italic mixed-case wordmark while staying readable for long Finnish words. Body: Archivo
  upright, width 100. One family = one font request per style.
- **Motif:** the **HK extrusion** – a hard grey-blue (#8D9DB3) shadow offset down-right, exactly like the
  shadow behind "HK" on the sign: photo frames, primary buttons, eyebrow markers, gloss rules, step
  numbers. Plus the **12° slant** of the HK strokes: eyebrow bars, list markers, rules, the skewed
  background bands and the signature sweep.
- **Brand in the wild:** dark graphite hall doors with oxide-red frames, grey ribbed cladding, the white
  sign; red Autoglym signs ("Käsittelypiste – Pesut, vahaukset, kiillotukset, sisäpesut"); worker in an
  Autoglym shirt. Blue Mercedes polished in the hall happens to match the logo blue – used as the first
  hero photo and the share image.
- **Voice:** relaxed, short, local; the company refers to itself by name ("HK Autofiksaamo lomilla"),
  thanks "asiakkaat ja yhteistyökumppanit", uses "fiksaillaan", "kesä kondikseen", "uuteen kiiltoon",
  "Taas kiiltää", "myllytys". The site uses *me* + *sinä*, short sentences, the company's own phrases
  ("uuteen kiiltoon", "Taas kiiltää", "kulkupeli") and quotes its posts verbatim with dates.

## Creative direction

- **Concept: "Kiiltoveto"** (the gloss sweep) – the moment a polished surface catches the light. Built
  from the sign: logo blue, the HK extrusion shadow and the 12° italic slant.
- **Hero composition** – material inventory: ~20 authentic Facebook photos, mostly 960×720 phone photos
  (2016–2018), a few 2048×1152; the proof is the *variety* of finished work (cars, a coach, a 1963
  Corvette, boats, motorcycles) plus the hall with its sign (profile photo, 2294×4096 after 2×).
  Candidates: (A) oversized headline first + a strip of four work photos below it; (B) text left + one
  photo right (blue Mercedes); (C) full-bleed hall photo with text over it. **Chosen A.** B lost because a
  single photo hides the variety that is the strongest proof; C lost because the hall shows the premises,
  not the work customers buy (and the portrait original needs a heavy crop) – the hall photo is used
  lower on the home page and on the contact page instead. The hall photo was enlarged 2× (Real-ESRGAN):
  sign lettering, Autoglym logos and the phone number checked at 100 % – not warped; licence plate
  blurred on the enlarged file. Hero photos are fully visible without scrolling at 1366×768, 1280×720,
  390×844 and 360×740 (test `hero … fully visible`). No logo inside the hero (the logo is in the header);
  the frames and their shadows stay ≥12 px inside the hero at all seven tested sizes (test).
- **Signature moment:** a slanted reflection (12°, HK stroke angle) sweeps across the four work photos one
  after another, like light travelling over freshly polished paint, while each frame's extrusion shadow
  slides out (CSS, ~1.3 s, once, `html.intro`; `endIntro()` at 1.5 s). H1, CTAs and navigation are final
  from the first paint.
- **Reveals:** photos settle inside their frame (scale 1.07 → 1), rules draw from the left; no vertical
  motion; text never hidden.
- **Custom interaction:** service selector (equal-height panels, mouse hover preview); work gallery with
  vehicle filter and a native `<dialog>` viewer (arrow keys).

## Pages

Etusivu `/` · Palvelut `/palvelut` · Pesut `/palvelut/pesut` · Kiillotus ja vahaus
`/palvelut/kiillotus-ja-vahaus` · Pinnoitus `/palvelut/pinnoitus` · Ajoneuvot `/ajoneuvot` · Työnäytteet
`/tyonaytteet` · Yhteystiedot `/yhteystiedot` (form first, click-to-load Google Maps) · Tietosuojaseloste
`/tietosuojaseloste` · 404.

## Current phase

Built, tested and deployed. Remaining: customer confirmations (below).

## Deployment

- Repository: https://github.com/samijturunen01/hk-autofiksaamo-demo (public), Pages source = GitHub Actions,
  `DEPLOY_ENABLED=true`.
- Live: https://samijturunen01.github.io/hk-autofiksaamo-demo/ – deployed 2026-12-07 and verified: every route
  200, unknown URL 404, `noindex, nofollow`, footer "Konseptidemo", theme colour, logo/favicon/og served;
  `LIVE_URL=https://samijturunen01.github.io npx playwright test tests/site` → 43 passed, 1 skipped.
- Lesson: component classes (`.btn` etc.) must live in `@layer components`; unlayered CSS beats Tailwind
  utilities, which hid the phone logo behind an unhidden desktop button. CI (Linux, overlay scrollbars)
  caught it; Windows' classic scrollbar masked it locally.

## Known issues / to confirm with the customer

- Opening hours (none published) → no hours, no live open status.
- Landline 013 316 550 (directories only) – not shown.
- Prices – none published.
- Stardust coating still offered? (one 2022 post).
- "Vuodesta 2000" = Trade Register date 24.1.2000.
- Autoglym: shown as text only (no official vector logo available; the signs are visible in the hall photo).
- Reviews must be refreshed before production (Google 4,7 / 3; Facebook 100 % / 5, checked 7.12.2026).

## Asset permissions

All photos are the company's own Facebook photos (authorised by the user, Prompt §8). Licence plates and
boat registration numbers blurred. Details: `docs/ASSET_PROVENANCE.md`.

## Testing status (2026-12-07)

- `npm run validate`: lint ✓, typecheck ✓, unit tests 142/142 ✓, build ✓ (9 routes + 404), check-dist 0 errors
  0 warnings ✓, check-secrets ✓, Playwright 150 passed / 6 skipped (mouse-only and desktop-only tests on the
  mobile project) ✓. `npm run verify:deploy` ✓.
- Site tests (`tests/site/hk-autofiksaamo.spec.ts`): first-screen CTAs and verified facts; hero frames inside
  the hero at 7 sizes; hero photos visible without scrolling at 4 sizes; signature moment ends and does not
  replay; selector equal height + hover preview; reveals without vertical offset; reviews with source;
  gallery filter + viewer; form first on the contact page; service preselect; demo form sends nothing; no
  mention of bCare Autofiksaamo.
- Word-break check (320/360/390/768/1024/1366, all pages): no split words, no horizontal overflow.
- `npm run review:shots`: all pages at 1440 and 390 inspected; brand check and intro frames inspected.
- Customer report PDF (5 pages, A4 landscape): automatic checks passed, every page inspected at 144 dpi.

## Next recommended action

Customer meeting: confirm the items above, ask for hours, prices and a few new photos
(`docs/IMAGE_REPLACEMENT_LIST.md`).
