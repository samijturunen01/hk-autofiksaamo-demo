/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos from the git-ignored
 * source-assets/facebook-raw/ to source-assets/original/ with descriptive names, blurring licence
 * plates and boat registration numbers first (Prompt.md §2 and §8). Sources: docs/ASSET_PROVENANCE.md.
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    // Profile photo, enlarged 2× (Real-ESRGAN): the hall at Salpakatu 12 B with its own sign
    { from: 'hk-fb-profiili-2x.jpg', to: 'facebook/halli-ja-kyltti.jpg', blur: [[720, 3340, 1110, 3530]] },
    { from: 'hk-fb-019.jpg', to: 'facebook/mersu-edesta-hallissa.jpg', blur: [[362, 422, 598, 508]] },
    { from: 'hk-fb-020.jpg', to: 'facebook/mersu-takaa.jpg', blur: [[758, 422, 908, 548]] },
    { from: 'hk-fb-021.jpg', to: 'facebook/mersu-sivusta.jpg', blur: [[0, 452, 98, 548]] },
    { from: 'hk-fb-008.jpg', to: 'facebook/linja-auto-edesta.jpg', blur: [[236, 575, 348, 645]] },
    { from: 'hk-fb-010.jpg', to: 'facebook/linja-auto-hallissa.jpg' },
    { from: 'hk-fb-011.jpg', to: 'facebook/linja-auto-pesu.jpg' },
    { from: 'hk-fb-014.jpg', to: 'facebook/corvette-sivusta.jpg' },
    { from: 'hk-fb-015.jpg', to: 'facebook/corvette-peilikiilto.jpg', blur: [[0, 500, 275, 580]] },
    { from: 'hk-fb-016.jpg', to: 'facebook/corvette-hallin-edessa.jpg', blur: [[178, 548, 265, 607], [920, 300, 960, 372]] },
    { from: 'hk-fb-012.jpg', to: 'facebook/corvette-hardtop-kiillotus.jpg' },
    { from: 'hk-fb-018.jpg', to: 'facebook/civic-type-r.jpg' },
    { from: 'hk-fb-017.jpg', to: 'facebook/civic-vanne.jpg' },
    { from: 'hk-fb-022.jpg', to: 'facebook/audi-a5.jpg', blur: [[62, 500, 108, 585]] },
    { from: 'hk-fb-005.jpg', to: 'facebook/honda-nc700x.jpg', blur: [[780, 250, 865, 355]] },
    { from: 'hk-fb-026.jpg', to: 'facebook/moottoripyorat-hallissa.jpg', blur: [[1605, 685, 1775, 985]] },
    { from: 'hk-fb-023.jpg', to: 'facebook/veneen-kiillotus.jpg' },
    { from: 'hk-fb-024.jpg', to: 'facebook/fairline-vene.jpg', blur: [[1090, 335, 1230, 405]] },
    { from: 'hk-fb-025.jpg', to: 'facebook/veneen-pesu-hallissa.jpg', blur: [[715, 270, 795, 318]] },
    { from: 'hk-fb-028.jpg', to: 'facebook/chevrolet-suburban.jpg', blur: [[195, 815, 325, 955]] },
  ],
}
