'use strict';
/* "Piles rechargeables Type-C" (D size, 1.5V): product data for the country catalogs.
   price = local price of ONE piece, step = rounding step of the 2 / 3 piece offers (2 pieces -10%, 3 pieces -20%).
   Texts: English (original), French (francophone view) and Swahili (Kenya, Tanzania, Uganda; to be proof-read by a native speaker).
   No reviews (none are real yet) and a 7-day guarantee, as given by the owner. */
const M = '/media/pile-rechargeable/';
const L = function (en, fr, sw) { return { en: en, fr: fr, sw: sw }; };

const blocks = [
  { media: 'charge-live.webp',
    en: ['Charge it directly with a Type-C cable', 'Plug the cable straight into the battery: the green light shows it is charging. No separate charger dock needed. A full charge takes about 4 hours.'],
    fr: ['Rechargez-la directement avec un câble Type-C', 'Branchez le câble directement sur la pile : le voyant vert indique que la charge est en cours. Aucun chargeur encombrant. Une charge complète prend environ 4 heures.'],
    sw: ['Ichaji moja kwa moja kwa kebo ya Type-C', 'Chomeka kebo moja kwa moja kwenye betri: taa ya kijani inaonyesha kwamba inachaji. Huhitaji kituo cha kuchaji. Chaji kamili huchukua takriban saa 4.'] },
  { media: 'chauffe-eau.webp',
    en: ['Fits the devices that take D batteries', 'Replace the disposable D batteries in your water heater, torches, radios and more. Same 1.5V as standard D batteries, so they go exactly where the old ones went.'],
    fr: ['Pour les appareils qui utilisent des piles D', 'Remplacez les piles D jetables de votre chauffe-eau, lampes, radios et autres appareils. Même tension 1,5V que les piles D classiques : elles se placent exactement au même endroit.'],
    sw: ['Zinafaa vifaa vinavyotumia betri za D', 'Badilisha betri za D za kutupa kwenye hita ya maji, tochi, redio na vifaa vingine. Zina volti 1.5V kama betri za kawaida za D, kwa hiyo zinaingia mahali pale pale.'] },
  { media: 'fini-les-jetables.webp',
    en: ['Stop buying disposable batteries', 'Instead of throwing batteries away and buying new ones again and again, recharge these over USB. Rated by the manufacturer for up to 1,200 recharges.'],
    fr: ['Fini les piles jetables à racheter', 'Au lieu de jeter vos piles et d’en racheter sans cesse, rechargez celles-ci en USB. Jusqu’à 1 200 recharges annoncées par le fabricant.'],
    sw: ['Acha kununua betri za kutupa', 'Badala ya kutupa betri na kununua nyingine tena na tena, zichaji kwa USB. Mtengenezaji anasema zinaweza kuchajiwa hadi mara 1,200.'] },
  { media: 'usbc.webp',
    en: ['Charge from a laptop, a phone charger or a power bank', 'Any USB port will do. One cable, nothing else to buy.'],
    fr: ['Rechargez sur un ordinateur, un chargeur de téléphone ou une batterie externe', 'N’importe quel port USB convient. Un seul câble, rien d’autre à acheter.'],
    sw: ['Chaji kwenye kompyuta, chaja ya simu au power bank', 'Mlango wowote wa USB unatosha. Kebo moja, huhitaji kununua kitu kingine.'] },
  { media: 'cable.webp',
    en: ['Built-in Type-C port', 'The charging port is on the battery itself, with a green indicator light, so you can see at a glance when it is charging.'],
    fr: ['Port Type-C intégré', 'Le port de charge est directement sur la pile, avec un voyant vert : vous voyez en un coup d’œil que la charge est en cours.'],
    sw: ['Mlango wa Type-C ndani ya betri', 'Mlango wa kuchaji uko kwenye betri yenyewe, pamoja na taa ya kijani, kwa hiyo unaona mara moja kwamba inachaji.'] },
  { media: 'pack.webp',
    en: ['What is in the box', 'A pack of 2 rechargeable batteries and a Type-C charging cable, ready to use. Pay on delivery.'],
    fr: ['Ce que contient le pack', 'Un lot de 2 piles rechargeables et un câble de charge Type-C, prêts à l’emploi. Paiement à la livraison.'],
    sw: ['Kilichomo kwenye kifurushi', 'Kifurushi cha betri 2 zinazochajiwa na kebo ya kuchaji ya Type-C, tayari kutumika. Lipa ukipokea.'] }
];

const specs = {
  en: ['Type: D size (R20) lithium rechargeable battery', 'Voltage: 1.5V constant output', 'Capacity: 12000mWh (8000 mAh)', 'Charging: built-in Type-C port, about 4 hours for a full charge', 'Lifespan: up to 1,200 recharges (manufacturer figure)', 'Holds its charge for 5 to 6 months when not in use', 'In the pack: 2 batteries and a Type-C cable'],
  fr: ['Type : pile rechargeable lithium format D (R20)', 'Tension : 1,5V constante', 'Capacité : 12000mWh (8000 mAh)', 'Recharge : port Type-C intégré, environ 4 heures pour une charge complète', 'Durée de vie : jusqu’à 1 200 recharges (donnée du fabricant)', 'Garde sa charge pendant 5 à 6 mois quand on ne s’en sert pas', 'Dans le lot : 2 piles et un câble Type-C'],
  sw: ['Aina: betri ya lithium inayochajiwa ya ukubwa wa D (R20)', 'Volti: 1.5V isiyobadilika', 'Uwezo: 12000mWh (8000 mAh)', 'Kuchaji: mlango wa Type-C ndani yake, takriban saa 4 kwa chaji kamili', 'Muda wa matumizi: hadi chaji 1,200 (kulingana na mtengenezaji)', 'Hudumisha chaji kwa miezi 5 hadi 6 isipotumika', 'Kwenye kifurushi: betri 2 na kebo ya Type-C']
};
const faq = [
  { q: L('How does cash on delivery work?', 'Comment fonctionne le paiement à la livraison ?', 'Malipo ukipokea hufanyaje?'),
    a: L('You order without paying. Our team calls to confirm, then you pay the courier in cash when your parcel arrives.',
         'Vous commandez sans payer. Notre équipe vous appelle pour confirmer, puis vous réglez en espèces au livreur à la réception de votre colis.',
         'Unaagiza bila kulipa. Timu yetu inakupigia simu kuthibitisha, kisha unamlipa mletaji pesa taslimu unapopokea kifurushi chako.') },
  { q: L('How long does delivery take?', 'Quels sont les délais de livraison ?', 'Uwasilishaji huchukua muda gani?'),
    a: L('Usually 2 to 5 business days depending on your city and country. We confirm the exact time on the call.',
         'En général 2 à 5 jours ouvrés selon votre ville et votre pays. Nous vous confirmons le délai précis lors de l’appel.',
         'Kwa kawaida siku 2 hadi 5 za kazi kulingana na mji na nchi yako. Tunathibitisha muda kamili kwenye simu.') },
  { q: L('Which devices can I use them in?', 'Dans quels appareils puis-je les utiliser ?', 'Naweza kuzitumia kwenye vifaa gani?'),
    a: L('In any device that takes D size (R20) 1.5V batteries, such as gas water heaters, torches and radios. Check that your device uses size D before ordering.',
         'Dans tout appareil qui utilise des piles de format D (R20) 1,5V : chauffe-eau à gaz, lampes, radios, etc. Vérifiez que votre appareil utilise bien le format D avant de commander.',
         'Kwenye kifaa chochote kinachotumia betri za ukubwa wa D (R20) 1.5V, kama hita za maji za gesi, tochi na redio. Hakikisha kifaa chako kinatumia ukubwa wa D kabla ya kuagiza.') },
  { q: L('How do I charge them?', 'Comment les recharger ?', 'Ninazichajije?'),
    a: L('Plug the Type-C cable into the battery and into any USB port, phone charger or power bank. A full charge takes about 4 hours.',
         'Branchez le câble Type-C sur la pile et sur n’importe quel port USB, chargeur de téléphone ou batterie externe. Une charge complète prend environ 4 heures.',
         'Chomeka kebo ya Type-C kwenye betri na kwenye mlango wowote wa USB, chaja ya simu au power bank. Chaji kamili huchukua takriban saa 4.') },
  { q: L('How long do they hold their charge?', 'Combien de temps gardent-elles leur charge ?', 'Zinadumisha chaji kwa muda gani?'),
    a: L('When not in use, the batteries keep their charge for 5 to 6 months.',
         'Quand elles ne sont pas utilisées, les piles gardent leur charge pendant 5 à 6 mois.',
         'Zisipotumika, betri hudumisha chaji kwa miezi 5 hadi 6.') },
  { q: L('Is there a guarantee?', 'Y a-t-il une garantie ?', 'Kuna dhamana?'),
    a: L('Yes, a 7-day guarantee. If your batteries are defective or do not work, tell us within 7 days of receiving them and we will replace them.',
         'Oui, une garantie de 7 jours. Si vos piles sont défectueuses ou ne fonctionnent pas, signalez-le dans les 7 jours suivant la réception et nous les remplaçons.',
         'Ndiyo, dhamana ya siku 7. Ikiwa betri zako ni mbovu au hazifanyi kazi, tuambie ndani ya siku 7 baada ya kuzipokea nasi tutazibadilisha.') },
  { q: L('Is shipping free?', 'La livraison est-elle offerte ?', 'Usafirishaji ni bure?'),
    a: L('Yes, delivery is free on every order.', 'Oui, la livraison est offerte sur toutes les commandes.', 'Ndiyo, usafirishaji ni bure kwa kila oda.') }
];

const trust = [
  { icon: 'cash', t: L('Cash on delivery', 'Paiement à la livraison', 'Lipa ukipokea') },
  { icon: 'truck', t: L('Fast delivery', 'Livraison rapide', 'Uwasilishaji wa haraka') },
  { icon: 'shield', t: L('7-day guarantee', 'Garantie 7 jours', 'Dhamana ya siku 7') },
  { icon: 'zap', t: L('USB-C rechargeable', 'Rechargeable USB-C', 'Inachajiwa kwa USB-C') }
];

module.exports = {
  id: 'pile-rechargeable',
  image: M + 'cover.webp',
  name: 'Rechargeable batteries, Type-C 1.5V, 12000mWh (D size)',
  nameFr: 'Piles rechargeables Type-C 1,5V, 12000mWh (format D)',
  description: 'D size 1.5V lithium rechargeable batteries with a built-in Type-C port. Recharge from any USB port, no charger dock needed. Pay on delivery.',
  descriptionFr: 'Piles rechargeables format D, 1,5V, lithium, avec port Type-C intégré. Rechargez-les sur n’importe quel port USB, sans chargeur encombrant. Paiement à la livraison.',
  sw: {
    name: 'Betri zinazochajiwa, Type-C 1.5V, 12000mWh (ukubwa wa D)',
    description: 'Betri za lithium zinazochajiwa za ukubwa wa D, 1.5V, zenye mlango wa Type-C ndani yake. Zichaji kwenye mlango wowote wa USB, bila kituo cha kuchaji. Lipa ukipokea.',
    bundles: ['Kifurushi 1 (betri 2)', 'Vifurushi 2 (betri 4)', 'Vifurushi 3 (betri 6)'],
    landing: blocks.map(function (b) { return { title: b.sw[0], text: b.sw[1] }; }).concat([{ title: 'Vipimo', text: specs.sw.join('\n') }])
  },
  landing: blocks.map(function (b) { return { title: b.en[0], text: b.en[1], media: M + b.media, titleFr: b.fr[0], textFr: b.fr[1], mediaFr: '' }; })
    .concat([{ title: 'Specifications', text: specs.en.join('\n'), media: '', titleFr: 'Caractéristiques', textFr: specs.fr.join('\n'), mediaFr: '' }]),
  labels: { en: ['1 pack (2 batteries)', '2 packs (4 batteries)', '3 packs (6 batteries)'], fr: ['1 lot (2 piles)', '2 lots (4 piles)', '3 lots (6 piles)'] },
  faq: faq,
  trust: trust,
  markets: {
    CI: { price: 26000, step: 100 }, SN: { price: 26000, step: 100 }, ML: { price: 26000, step: 100 }, BF: { price: 26000, step: 100 },
    CM: { price: 26000, step: 100 }, GA: { price: 26000, step: 100 }, CG: { price: 26000, step: 100 }, GQ: { price: 26000, step: 100 },
    TD: { price: 26000, step: 100 }, CF: { price: 26000, step: 100 },
    CD: { price: 84000, step: 100 }, GN: { price: 420000, step: 1000 },
    TZ: { price: 99999, step: 1 }, KE: { price: 4700, step: 10 }, ZM: { price: 849, step: 1 }, ZA: { price: 699, step: 1 },
    UG: { price: 159000, step: 100 }, GH: { price: 525, step: 1 }, ZW: { price: 35, step: 1 }, SS: { price: 214000, step: 100 }
  }
};
