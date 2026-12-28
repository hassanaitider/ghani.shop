'use strict';
/* "InspectPro" telescopic LED inspection pen: product data for the country catalogs (same offer as cargolf.net's /inspect-pen).
   price = local price of ONE piece, step = rounding step of the 2 / 3 piece offers (2 pieces -10%, 3 pieces -20%).
   Copy and photos are the ones of the cargolf page; its illustrative before/after images are not used. No reviews (none are real yet). */
const M = '/media/inspect-pen/';
const photos = [
  { t: 'Reach the places light can\'t', tf: 'Atteignez les endroits sans lumière', d: 'The telescopic shaft extends deep into engine bays, cabinets and tight gaps. Aim a bright LED beam exactly where you need to look.', df: 'La tige télescopique s\'allonge au fond des compartiments moteur, des placards et des interstices étroits. Dirigez un faisceau LED vif exactement là où vous regardez.' },
  { t: 'Light up every dark corner', tf: 'Éclairez chaque recoin sombre', d: 'A focused LED beam cuts through shadow to reveal leaks, scratches and loose parts. Inspect confidently without holding a second light.', df: 'Un faisceau LED concentré perce l\'obscurité pour révéler fuites, rayures et pièces desserrées. Vérifiez tout sans tenir une seconde lampe.' },
  { t: 'Pocket size, always ready', tf: 'Format de poche, toujours prêt', d: 'The slim pen body slips into a pocket or glove box and takes up almost no room. It is ready the moment something needs checking.', df: 'Le corps fin du stylo se glisse dans une poche ou une boîte à gants sans encombrer. Il est prêt dès qu\'un contrôle s\'impose.' },
  { t: 'Pick up what you can\'t reach', tf: 'Récupérez l\'inaccessible', d: 'A strong magnetic tip retrieves dropped screws and small metal parts from deep compartments. No need to dismantle panels to get them back.', df: 'L\'embout magnétique puissant rattrape vis et petites pièces métalliques au fond des compartiments. Inutile de démonter les panneaux pour les récupérer.' },
  { t: 'One tool for car, home and workshop', tf: 'Un outil pour l\'auto, la maison et l\'atelier', d: 'Use it to inspect engines, furniture and appliances, then extend and pick up small parts with the same pen. Compact enough to keep within reach.', df: 'Inspectez moteurs, meubles et appareils, puis allongez le stylo pour saisir de petites pièces. Assez compact pour rester toujours à portée de main.' }
];
const benefits = [
  { t: 'See in the dark', tf: 'Voyez dans le noir', d: 'A bright LED lights up engine bays, cabinets and tight spaces.', df: 'Une LED puissante éclaire le moteur, les meubles et les espaces étroits.' },
  { t: 'Spot every scratch', tf: 'Repérez chaque rayure', d: 'Reveal paint scratches and dents that normal light hides.', df: 'Révélez les rayures et bosses que la lumière normale cache.' },
  { t: 'Magnetic pickup', tf: 'Récupération magnétique', d: 'Retrieve screws and small metal parts from places your hand can\'t reach.', df: 'Récupérez vis et petites pièces métalliques hors de portée de la main.' }
];
const block = function (t, tf, d, df, media) { return { title: t, text: d, media: media, titleFr: tf, textFr: df, mediaFr: '' }; };

module.exports = {
  id: 'inspect-pen',
  image: M + 'cover-en.webp',
  imageFr: M + 'cover-fr.webp',
  name: 'InspectPro telescopic LED inspection pen',
  nameFr: 'InspectPro, stylo d\'inspection LED télescopique',
  description: 'The telescopic LED inspection pen with a magnetic tip. Light up dark corners, spot scratches, pick up dropped screws. Pay on delivery.',
  descriptionFr: 'Le stylo d\'inspection LED télescopique à embout magnétique. Éclairez les recoins sombres, repérez les rayures, récupérez les vis tombées. Paiement à la livraison.',
  landing: benefits.map(function (b, i) { return block(b.t, b.tf, b.d, b.df, M + 'benefit-anim-' + (i + 1) + '.webp'); })
    .concat(photos.map(function (p, i) { return block(p.t, p.tf, p.d, p.df, M + 'photo-' + (i + 1) + '.webp'); })),
  markets: {
    CI: { price: 22000, step: 100 }, SN: { price: 22000, step: 100 }, ML: { price: 22000, step: 100 }, BF: { price: 22000, step: 100 },
    CM: { price: 22000, step: 100 }, TD: { price: 22000, step: 100 }, CF: { price: 22000, step: 100 }, GQ: { price: 22000, step: 100 }, GA: { price: 22000, step: 100 }, CG: { price: 22000, step: 100 }, CD: { price: 87000, step: 100 },
    GN: { price: 329000, step: 100 }, ZM: { price: 750, step: 5 }, TZ: { price: 87000, step: 100 }, KE: { price: 4200, step: 10 },
    UG: { price: 135000, step: 100 }, GH: { price: 399, step: 1 }, SS: { price: 45000, step: 100 }, ZA: { price: 599, step: 1 }, ZW: { price: 30, step: 1 }
  }
};
