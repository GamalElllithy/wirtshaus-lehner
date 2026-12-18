export type Dish = {
  name: string
  description?: string
  price: string
  allergens?: string[]
  additives?: string[]
  v?: boolean
  vg?: boolean
}

export type MenuCategory = {
  id: string
  title: string
  short: string
  note?: string
  dishes: Dish[]
}

export const allergens = [
  { code: 'a', label: 'Glutenhaltiges Getreide (Weizen, Roggen, Gerste, Hafer, Dinkel, Kamut)' },
  { code: 'b', label: 'Krebstiere' },
  { code: 'c', label: 'Eier' },
  { code: 'd', label: 'Fisch' },
  { code: 'e', label: 'Erdnüsse' },
  { code: 'f', label: 'Soja' },
  { code: 'g', label: 'Milch und Laktose' },
  { code: 'h', label: 'Schalenfrüchte (Mandeln, Haselnüsse, Walnüsse, Cashew, Pecan, Paranuss, Pistazie, Macadamia)' },
  { code: 'i', label: 'Sellerie' },
  { code: 'j', label: 'Senf' },
  { code: 'k', label: 'Sesam' },
  { code: 'l', label: 'Schwefeldioxid und Sulfite' },
  { code: 'm', label: 'Lupinen' },
  { code: 'n', label: 'Weichtiere' },
]

export const additives = [
  { code: '1', label: 'mit Farbstoff' },
  { code: '2', label: 'mit Konservierungsstoff' },
  { code: '3', label: 'mit Antioxidationsmittel' },
  { code: '4', label: 'mit Geschmacksverstärker' },
  { code: '5', label: 'geschwefelt' },
  { code: '6', label: 'geschwärzt' },
  { code: '7', label: 'gewachst' },
  { code: '8', label: 'mit Phosphat' },
  { code: '9', label: 'mit Süßungsmittel' },
  { code: '10', label: 'enthält eine Phenylalaninquelle' },
  { code: '11', label: 'mit Nitritpökelsalz' },
  { code: '12', label: 'koffeinhaltig' },
  { code: '13', label: 'chininhaltig' },
]

export const menu: MenuCategory[] = [
  {
    id: 'brotzeit',
    title: 'Brotzeit & Vorspeisen',
    short: 'Brotzeit',
    dishes: [
      {
        name: 'Obatzda mit Brezn und Radi',
        description: 'Camembert, Butter, Zwiebel und Paprika, dazu eine Brezn und Radieschen.',
        price: '9,40 €',
        allergens: ['a', 'g'],
        v: true,
      },
      {
        name: 'Brotzeitplatte für zwei',
        description: 'Geräucherter Speck, Bergkäse, Leberwurst, Radi, Essiggurken und Bauernbrot.',
        price: '21,50 €',
        allergens: ['a', 'g', 'j'],
      },
      {
        name: 'Wurstsalat mit Brezn',
        description: 'Regensburger Wurst, Zwiebeln, Essig und Öl, dazu eine Brezn.',
        price: '11,80 €',
        allergens: ['a', 'j', 'l'],
      },
      {
        name: 'Geräucherte Forelle aus dem Isarwinkel',
        description: 'Mit Meerrettich, Zitrone und Schwarzbrot.',
        price: '13,50 €',
        allergens: ['a', 'd', 'g'],
      },
      {
        name: 'Brezn mit Butter',
        description: 'Von der Bäckerei Krämer, jeden Morgen frisch.',
        price: '3,60 €',
        allergens: ['a', 'g'],
        v: true,
      },
      {
        name: 'Blattsalat mit Kürbiskernöl',
        description: 'Kopfsalat, Radicchio, geröstete Kerne, Kürbiskernöl aus der Steiermark.',
        price: '5,90 €',
        vg: true,
      },
    ],
  },
  {
    id: 'suppen',
    title: 'Suppen',
    short: 'Suppen',
    dishes: [
      {
        name: 'Rinderbrühe mit Leberknödel',
        description: 'Über Nacht gezogene Brühe, ein Leberknödel, Schnittlauch.',
        price: '7,20 €',
        allergens: ['a', 'c', 'g', 'i', 'l'],
      },
      {
        name: 'Grießnockerlsuppe',
        description: 'Klare Brühe mit zwei Grießnockerln.',
        price: '6,40 €',
        allergens: ['a', 'c', 'g', 'i'],
      },
      {
        name: 'Kartoffelsuppe',
        description: 'Mit geräuchertem Bauch und gerösteten Brotwürfeln.',
        price: '6,80 €',
        allergens: ['a', 'g', 'i', 'l'],
      },
      {
        name: 'Kürbissuppe mit Kürbiskernen',
        description: 'Im Herbst, mit Crème fraîche und Kernöl.',
        price: '7,10 €',
        allergens: ['g'],
        v: true,
      },
    ],
  },
  {
    id: 'klassiker',
    title: 'Wirtshaus-Klassiker',
    short: 'Klassiker',
    dishes: [
      {
        name: 'Schweinshaxe',
        description: 'Knusprig gebraten, mit Dunkelbiersoße, Semmelknödel und Krautsalat.',
        price: '24,80 €',
        allergens: ['a', 'c', 'g', 'i'],
      },
      {
        name: 'Schweinsbraten',
        description: 'Vom Nacken, mit Kartoffelknödel und Blaukraut.',
        price: '18,60 €',
        allergens: ['a', 'c', 'g', 'i'],
      },
      {
        name: 'Wiener Schnitzel vom Kalb',
        description: 'In Butterschmalz gebacken, mit Kartoffel-Gurken-Salat und Preiselbeeren.',
        price: '23,40 €',
        allergens: ['a', 'c', 'g', 'j'],
      },
      {
        name: 'Rindergulasch',
        description: 'Mit Paprika, Semmelknödel und Beilagensalat.',
        price: '17,90 €',
        allergens: ['a', 'c', 'g', 'i', 'l'],
      },
      {
        name: 'Drei Rostbratwürstl',
        description: 'Vom Metzger Lenz in Dietramszell, mit Sauerkraut und Kartoffelpüree.',
        price: '15,40 €',
        allergens: ['a', 'g', 'i', 'j', 'l'],
      },
      {
        name: 'Entenbrust mit Rotkohl',
        description: 'Gebraten, mit Kartoffelklößen. Im Herbst und Winter.',
        price: '21,90 €',
        allergens: ['a', 'c', 'g', 'i'],
      },
      {
        name: 'Zwiebelrostbraten',
        description: 'Vom Rind, mit Röstzwiebeln und Spätzle.',
        price: '24,50 €',
        allergens: ['a', 'c', 'g', 'i'],
      },
    ],
  },
  {
    id: 'vegetarisch',
    title: 'Vegetarisch',
    short: 'Vegetarisch',
    dishes: [
      {
        name: 'Käsespätzle',
        description: 'Hausgemachte Spätzle mit Bergkäse und Röstzwiebeln, dazu Salat.',
        price: '14,60 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
      {
        name: 'Pilzrahmsoße mit Semmelknödel',
        description: 'Pfifferlinge oder Champignons, je nach Saison.',
        price: '15,20 €',
        allergens: ['a', 'c', 'g', 'i'],
        v: true,
      },
      {
        name: 'Ofengemüse mit Kräuterquark',
        description: 'Gemüse aus der Region, dazu Bauernbrot.',
        price: '13,80 €',
        allergens: ['a', 'g'],
        v: true,
      },
      {
        name: 'Spinatknödel mit brauner Butter',
        description: 'Mit Bergkäse überbacken, dazu Salat.',
        price: '13,40 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
      {
        name: 'Gebratene Semmelknödel mit Ei',
        description: 'Zwei Spiegeleier, Salat und Schnittlauch.',
        price: '12,90 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
    ],
  },
  {
    id: 'suesses',
    title: 'Süßes',
    short: 'Süßes',
    dishes: [
      {
        name: 'Kaiserschmarrn',
        description: 'Im Guss gebacken, mit Apfelmus. Für zwei zum Teilen.',
        price: '9,60 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
      {
        name: 'Apfelstrudel',
        description: 'Hausgemacht, mit Vanillesoße oder einer Kugel Eis.',
        price: '7,40 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
      {
        name: 'Dampfnudel mit Vanillesoße',
        description: 'Mit brauner Butter und Zimt.',
        price: '7,20 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
      {
        name: 'Topfenstrudel',
        description: 'Mit Marillenröster und Sahne.',
        price: '7,80 €',
        allergens: ['a', 'c', 'g'],
        v: true,
      },
    ],
  },
  {
    id: 'getraenke',
    title: 'Getränke',
    short: 'Getränke',
    note: 'Offene Weine und Flaschenbier auf Anfrage. Leitungswasser servieren wir gern.',
    dishes: [
      { name: 'Helles vom Fass, 0,5 l', description: 'Aus einer Brauerei im Landkreis.', price: '4,90 €', allergens: ['a', 'l'] },
      { name: 'Weißbier, 0,5 l', price: '5,30 €', allergens: ['a', 'l'] },
      { name: 'Dunkles, 0,5 l', price: '5,10 €', allergens: ['a', 'l'] },
      { name: 'Radler, 0,5 l', price: '4,70 €', allergens: ['a', 'l'] },
      { name: 'Alkoholfreies Helles, 0,5 l', price: '4,60 €', allergens: ['a', 'l'] },
      { name: 'Apfelschorle, 0,4 l', price: '3,90 €', allergens: ['l'] },
      { name: 'Spezi, 0,4 l', price: '3,90 €', additives: ['12'] },
      { name: 'Mineralwasser, 0,25 l', price: '2,80 €' },
      { name: 'Kaffee', price: '3,20 €', additives: ['12'] },
      { name: 'Espresso', price: '2,60 €', additives: ['12'] },
      { name: 'Fränkischer Silvaner, 0,2 l', price: '6,20 €', allergens: ['l'] },
      { name: 'Grauburgunder, 0,2 l', price: '6,40 €', allergens: ['l'] },
      { name: 'Enzian, 2 cl', price: '3,80 €' },
      { name: 'Williams Christ, 2 cl', price: '3,80 €' },
    ],
  },
]
