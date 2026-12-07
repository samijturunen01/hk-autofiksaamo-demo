/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 * Every photo is HK Autofiksaamo's own, from its Facebook page (licence plates blurred, see
 * photos.config.mjs). Provenance: docs/ASSET_PROVENANCE.md.
 * Most originals are 960 px phone photos from 2016–2018: they are only shown in frames that their
 * own pixels can carry (strips, collages, gallery tiles), never stretched full-bleed.
 */
const phone = [360, 480, 720, 960]
const wide = [480, 800, 1200, 1600, 2048]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 84,
  images: {
    // The hall at Salpakatu 12 B with its sign (profile photo, enlarged 2× – checked at 100 %)
    halli: { file: 'source-assets/original/facebook/halli-ja-kyltti.jpg', widths: [480, 720, 960, 1280, 1600], crop: [0, 180, 2294, 2560], quality: 80 },
    'halli-kyltti': { file: 'source-assets/original/facebook/halli-ja-kyltti.jpg', widths: [480, 800, 1200, 1600], crop: [0, 300, 2294, 980], quality: 80 },
    // Work
    'mersu-edesta': { file: 'source-assets/original/facebook/mersu-edesta-hallissa.jpg', widths: phone },
    'mersu-takaa': { file: 'source-assets/original/facebook/mersu-takaa.jpg', widths: phone },
    'mersu-sivusta': { file: 'source-assets/original/facebook/mersu-sivusta.jpg', widths: phone },
    'linja-auto': { file: 'source-assets/original/facebook/linja-auto-edesta.jpg', widths: phone },
    'linja-auto-hallissa': { file: 'source-assets/original/facebook/linja-auto-hallissa.jpg', widths: phone },
    'linja-auto-pesu': { file: 'source-assets/original/facebook/linja-auto-pesu.jpg', widths: phone },
    'corvette-sivusta': { file: 'source-assets/original/facebook/corvette-sivusta.jpg', widths: phone },
    'corvette-kiilto': { file: 'source-assets/original/facebook/corvette-peilikiilto.jpg', widths: phone },
    'corvette-halli': { file: 'source-assets/original/facebook/corvette-hallin-edessa.jpg', widths: phone },
    'corvette-hardtop': { file: 'source-assets/original/facebook/corvette-hardtop-kiillotus.jpg', widths: phone },
    'civic-type-r': { file: 'source-assets/original/facebook/civic-type-r.jpg', widths: phone },
    'civic-vanne': { file: 'source-assets/original/facebook/civic-vanne.jpg', widths: phone },
    'audi-a5': { file: 'source-assets/original/facebook/audi-a5.jpg', widths: phone },
    'honda-nc700x': { file: 'source-assets/original/facebook/honda-nc700x.jpg', widths: phone },
    moottoripyorat: { file: 'source-assets/original/facebook/moottoripyorat-hallissa.jpg', widths: wide, quality: 80 },
    'veneen-kiillotus': { file: 'source-assets/original/facebook/veneen-kiillotus.jpg', widths: phone },
    'fairline-vene': { file: 'source-assets/original/facebook/fairline-vene.jpg', widths: wide, quality: 80 },
    'veneen-pesu': { file: 'source-assets/original/facebook/veneen-pesu-hallissa.jpg', widths: phone },
    chevrolet: { file: 'source-assets/original/facebook/chevrolet-suburban.jpg', widths: wide, quality: 80 },
  },
}
