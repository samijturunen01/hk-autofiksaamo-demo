# Asset provenance – HK Autofiksaamo

All photos are HK Autofiksaamo's own photos posted on its own Facebook page
(https://www.facebook.com/profile.php?id=100057230067134), collected 2026-12-07 with the starter's photo
collector (bundle `hk-autofiksaamo-facebook-1.fbbundle`) and, for the profile photo, the page's public
`og:image`. Publication rights: authorised by the user for this demo (Prompt.md §8 – company photos on the
company's own page). Raw files stay in the git-ignored `source-assets/facebook-raw/`; only blurred copies
are in `source-assets/original/` (`photos.config.mjs` lists every blur region). Licence plates (cars,
coach, motorcycles, a van in the background) and boat registration numbers are blurred and checked.

## Logo and brand

| File | Source | Notes |
|---|---|---|
| `public/brand/logo.svg`, `logo-white.svg` | The sign on the hall in the Facebook profile photo | Enlarged 2× (Real-ESRGAN realesrgan-x4plus, original 1147×2048), perspective-corrected (`source-assets/brand/warp.cjs`), traced with potrace (`source-assets/brand/trace-logo2.mjs`). Colours measured: #4084DB, #8D9DB3. No redesign. White version: lettering white, shadow #8FA6C8, for the dark footer. |
| `public/brand/hk-mark.svg` | Same trace, "HK" + shadow only | 404 page |
| `public/favicon.svg`, `public/og.jpg` | `npm run brand:assets` from the logo + `mersu-edesta-hallissa.jpg` | favicon = HK mark on white |
| `source-assets/brand/kyltti-oikaistu.png`, `kyltti-oikaistu-2x.png` | Straightened sign (1×, 2×) | measurement and tracing source |

## Photos

| Local file | Raw file (size) | Facebook photo |
|---|---|---|
| `source-assets/original/facebook/halli-ja-kyltti.jpg` | hk-fb-profiili.jpg (1147×2048) → enlarged 2× (2294×4096) | profile photo of the page (og:image) |
| `source-assets/original/facebook/mersu-edesta-hallissa.jpg` | hk-fb-019.jpg (960×720) | https://www.facebook.com/photo/?fbid=1261472567247151 |
| `source-assets/original/facebook/mersu-takaa.jpg` | hk-fb-020.jpg (960×720) | https://www.facebook.com/photo/?fbid=1261472537247154 |
| `source-assets/original/facebook/mersu-sivusta.jpg` | hk-fb-021.jpg (960×720) | https://www.facebook.com/photo/?fbid=1261472510580490 |
| `source-assets/original/facebook/linja-auto-edesta.jpg` | hk-fb-008.jpg (960×720) | https://www.facebook.com/photo/?fbid=1578683868859351 |
| `source-assets/original/facebook/linja-auto-hallissa.jpg` | hk-fb-010.jpg (960×720) | https://www.facebook.com/photo/?fbid=1578683752192696 |
| `source-assets/original/facebook/linja-auto-pesu.jpg` | hk-fb-011.jpg (960×720) | https://www.facebook.com/photo/?fbid=1578683708859367 |
| `source-assets/original/facebook/corvette-sivusta.jpg` | hk-fb-014.jpg (960×720) | https://www.facebook.com/photo/?fbid=1538326479561757 |
| `source-assets/original/facebook/corvette-peilikiilto.jpg` | hk-fb-015.jpg (960×720) | https://www.facebook.com/photo/?fbid=1538326452895093 |
| `source-assets/original/facebook/corvette-hallin-edessa.jpg` | hk-fb-016.jpg (960×720) | https://www.facebook.com/photo/?fbid=1538326429561762 |
| `source-assets/original/facebook/corvette-hardtop-kiillotus.jpg` | hk-fb-012.jpg (960×720) | https://www.facebook.com/photo/?fbid=1539998389394566 |
| `source-assets/original/facebook/civic-type-r.jpg` | hk-fb-018.jpg (960×540) | https://www.facebook.com/photo/?fbid=1436552693072470 |
| `source-assets/original/facebook/civic-vanne.jpg` | hk-fb-017.jpg (960×540) | https://www.facebook.com/photo/?fbid=1436552733072466 |
| `source-assets/original/facebook/audi-a5.jpg` | hk-fb-022.jpg (960×720) | https://www.facebook.com/photo/?fbid=1096553930405683 |
| `source-assets/original/facebook/honda-nc700x.jpg` | hk-fb-005.jpg (960×720) | https://www.facebook.com/photo/?fbid=1787297524664650 |
| `source-assets/original/facebook/moottoripyorat-hallissa.jpg` | hk-fb-026.jpg (2048×1152) | https://www.facebook.com/photo/?fbid=1080085635385846 |
| `source-assets/original/facebook/veneen-kiillotus.jpg` | hk-fb-023.jpg (960×720) | https://www.facebook.com/photo/?fbid=1082349938492749 |
| `source-assets/original/facebook/fairline-vene.jpg` | hk-fb-024.jpg (2048×1152) | https://www.facebook.com/photo/?fbid=1081317465262663 |
| `source-assets/original/facebook/veneen-pesu-hallissa.jpg` | hk-fb-025.jpg (960×720) | https://www.facebook.com/photo/?fbid=1081091741951902 |
| `source-assets/original/facebook/chevrolet-suburban.jpg` | hk-fb-028.jpg (2048×1152) | https://www.facebook.com/photo/?fbid=1080080735386336 |

`halli-ja-kyltti.jpg`: enlarged 2× with Real-ESRGAN (realesrgan-x4plus), no content changes; original
1147×2048. Checked at 100 %: sign lettering, Autoglym logos and the phone number are not warped; the licence
plate was blurred on the enlarged file; asphalt slightly smoothed, not visible at the sizes shown.

All web sizes are produced by `npm run images` (`images.config.mjs`) into `public/images/`.

## Third-party brands

- **Autoglym** – mentioned as text only ("Autoglym-käsittelypiste", as on the company's own signs). The only
  official files found were a 130 px PNG (autoglym.com) and a 200 px JPG (Wikimedia Commons): too small for
  a clean logo, so no logo is shown. The Autoglym signs are visible in the company's own hall photo.
- **Stardust (PCS2)** – text only, with the connection stated as in Stardust's own post (26.8.2022).

## Not used

- Street View imagery (Google listing) – never used.
- Customer review photos – none exist.
- `hk-fb-001` (Christmas greeting 2025), `hk-fb-004` (holiday image), `hk-fb-007` (snowmobile event trailer
  decal – unclear what the job was), duplicates `hk-fb-002/003/027`.
- Stardust PCS's photo of the coated truck (posted by Stardust, not by the company) – to request.
