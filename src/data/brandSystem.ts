export interface ColorSwatchSpec {
  id: string;
  index: string;
  name: string;
  hex: string;
  role: string;
  cmyk: string;
  pantoneRef: string;
  textOnSwatch: 'umber' | 'offwhite';
}

export interface TypeSpecimenSpec {
  id: string;
  tier: string;
  family: string;
  classification: string;
  sampleText: string;
  specs: string;
  variant: 'serif-headline' | 'serif-italic' | 'micro-sans';
}

export interface MaterialCalloutSpec {
  id: string;
  index: string;
  title: string;
  detail: string;
  metric: string;
  diagramType: 'stock' | 'felt' | 'emboss' | 'ink';
}

export const BRAND_IDENTITY = {
  brandName: 'STUDIO NÉO',
  subtitle: 'ATELIER DE PAPIER • COLLECTION 01',
  discipline: 'Luxury Minimalist Stationery & Postcard Capsule',
  plateCode: 'PLATE 01 — IDENTITY SYSTEM & TACTILE SPECIFICATION',
  origin: 'PARIS · KYOTO',
  gridSpec: '12-COL ORTHOGRAPHIC · 8PX BASELINE · 1:1.414 RATIO',
} as const;

export const COLOR_PALETTE: ColorSwatchSpec[] = [
  {
    id: 'warm-ecru',
    index: '01',
    name: 'Warm Ecru',
    hex: '#F6F3EB',
    role: 'Primary Uncoated Paper Ground',
    cmyk: '03 / 04 / 08 / 00',
    pantoneRef: 'COTTON NATURAL',
    textOnSwatch: 'umber',
  },
  {
    id: 'sandstone',
    index: '02',
    name: 'Sandstone',
    hex: '#E7E0D3',
    role: 'Secondary Envelope & Folio Stock',
    cmyk: '08 / 10 / 16 / 01',
    pantoneRef: 'WARM STONE 02',
    textOnSwatch: 'umber',
  },
  {
    id: 'terracotta-clay',
    index: '03',
    name: 'Terracotta Clay',
    hex: '#C48F75',
    role: 'Wax Seal & Foil Accent Ink',
    cmyk: '19 / 44 / 49 / 03',
    pantoneRef: 'OXIDE CLAY 03',
    textOnSwatch: 'umber',
  },
  {
    id: 'olive-ash',
    index: '04',
    name: 'Olive Ash',
    hex: '#8A8574',
    role: 'Caption Rules & Micro Annotations',
    cmyk: '42 / 38 / 50 / 12',
    pantoneRef: 'MINERAL ASH 04',
    textOnSwatch: 'offwhite',
  },
  {
    id: 'deep-umber',
    index: '05',
    name: 'Deep Umber',
    hex: '#3D342E',
    role: 'Primary Matte Offset Press Ink',
    cmyk: '62 / 64 / 68 / 56',
    pantoneRef: 'CHARRED UMBER 05',
    textOnSwatch: 'offwhite',
  },
  {
    id: 'off-white',
    index: '06',
    name: 'Off-White',
    hex: '#FAF9F6',
    role: 'Vellum Insert & Blind Highlight',
    cmyk: '01 / 01 / 03 / 00',
    pantoneRef: 'PURE RAG 06',
    textOnSwatch: 'umber',
  },
];

export const TYPE_PAIRING_GUIDELINES: TypeSpecimenSpec[] = [
  {
    id: 'serif-headline',
    tier: '01 / Display & Wordmark',
    family: 'Bodoni Moda — Regular 400',
    classification: 'High-Contrast Editorial Serif',
    sampleText: 'Quiet Architecture of Paper',
    specs: 'Tracking +0.16em · Leading 1.08 · Scale 36–64pt',
    variant: 'serif-headline',
  },
  {
    id: 'serif-italic',
    tier: '02 / Editorial Subhead & Correspondence',
    family: 'Bodoni Moda — Italic 400',
    classification: 'Calligraphic Contrast Italic',
    sampleText: 'Tactile impressions pressed into raw cotton fiber',
    specs: 'Tracking +0.02em · Leading 1.35 · Scale 18–26pt',
    variant: 'serif-italic',
  },
  {
    id: 'micro-sans',
    tier: '03 / Micro Captions & Colophon',
    family: 'Plus Jakarta Sans — Medium 500',
    classification: 'Spaced Geometric Sans-Serif',
    sampleText: 'ATELIER DE PAPIER • ARCHIVAL EDITION • 350 GSM COTTON',
    specs: 'Tracking +0.26em · Leading 1.50 · Scale 9–11pt',
    variant: 'micro-sans',
  },
];

export const MATERIAL_CALLOUTS: MaterialCalloutSpec[] = [
  {
    id: 'cotton-paper',
    index: 'M1',
    title: '350gsm uncoated cotton paper',
    detail: '100% long-staple cotton rag, acid-free archival mill sheet with natural deckle edge tolerance.',
    metric: '0.48 mm caliper',
    diagramType: 'stock',
  },
  {
    id: 'felt-texture',
    index: 'M2',
    title: 'Fibrous felt texture',
    detail: 'Woolen-felt pressed surface grain retaining organic cotton tooth on both recto and verso.',
    metric: '42 Sheffield smoothness',
    diagramType: 'felt',
  },
  {
    id: 'blind-embossing',
    index: 'M3',
    title: 'Subtle blind embossing',
    detail: 'Uninked brass die deboss of the Studio Néo monogram using single-level dry impression.',
    metric: '0.25 mm impression',
    diagramType: 'emboss',
  },
  {
    id: 'matte-ink',
    index: 'M4',
    title: 'Matte offset ink',
    detail: 'Soy-based Deep Umber and Terracotta mineral pigments absorbed cleanly with zero gloss.',
    metric: '2% specular sheen',
    diagramType: 'ink',
  },
];

export interface EditorialPostcardSpec {
  id: string;
  number: string;
  title: string;
  category: string;
  dimensions: string;
  paperHex: string;
}

export const EDITORIAL_POSTCARDS = {
  left: {
    id: 'postcard-01',
    number: '01',
    brandHeader: 'STUDIO NÉO',
    title: 'THE ART OF SLOW LIVING',
    category: 'Editorial Art Postcard',
    captionItalic: '01 / OBSERVATIONS ON LIGHT & STILLNESS',
    footerSans: 'COLLECTION DE PAPIER — N° 01',
    dimensions: '4 × 6 IN · 101.6 × 152.4 MM',
    paperHex: '#F6F3EB',
    artworkSrc: '/src/assets/images/plaster_arch_shadows_1797168298894.jpg',
    artworkAlt:
      'Minimalist architectural study of sunlit lime-plaster arches and dried botanical stem shadows in warm ecru, sandstone, and deep umber tones.',
  },
  right: {
    id: 'postcard-02',
    number: '02',
    title: 'NOTES ON BEING',
    category: 'Typographic Literary Postcard',
    headlineUpper: 'TO NOTICE THE QUIET HOURS',
    stanzaLines: [
      'The subtle warmth of morning light',
      'shifting across linen, paper, and stone.',
    ],
    footerSans: 'STUDIO NÉO • ATELIER DE PAPIER • EDITORIAL POSTCARD 02',
    dimensions: '4 × 6 IN · 101.6 × 152.4 MM',
    paperHex: '#F1ECE1',
  },
} as const;

export const BUSINESS_CARDS = {
  front: {
    id: 'card-front',
    sideLabel: 'FRONT · 3.5 × 2 IN',
    brandName: 'STUDIO NÉO',
    subtitle: 'ATELIER DE PAPIER',
    cornerCaption: 'COLLECTION 01 — OBJECTS & PRINT',
    stockSpec: '600GSM COTTON RAG · BLIND DEBOSS',
    paperHex: '#F6F3EB',
  },
  back: {
    id: 'card-back',
    sideLabel: 'BACK · 3.5 × 2 IN',
    brandName: 'STUDIO NÉO',
    subheader: 'DESIGN & CURATION',
    personLine: 'CLARA VANCE / CREATIVE DIRECTOR',
    contactLines: [
      'INFO@STUDIONEO.COM',
      'WWW.STUDIONEO.COM',
      '+33 (0)1 42 77 88 00',
      'PARIS — TOKYO',
    ],
    gridCoordinate: 'EDITION 01 / 2026',
    paperHex: '#E7E0D3',
  },
} as const;

export const CAPSULE_INSERTS = {
  thankYou: {
    id: 'piece-05',
    number: '05',
    dimensions: '4 × 5.5 IN · 101.6 × 139.7 MM',
    brandHeader: 'STUDIO NÉO',
    subLine: 'THANK YOU FOR SEEKING THE QUIET THINGS',
    message:
      'With sincere gratitude for welcoming our objects and paper into your space. May it bring a moment of pause to your everyday.',
    footerLine:
      'HANDCRAFTED IN LIMITED EDITIONS • N° ___ OF 250 • PARIS — TOKYO',
    paperHex: '#F6F3EB',
  },
  careInsert: {
    id: 'piece-06',
    number: '06',
    dimensions: '3 × 4 IN · 76.2 × 101.6 MM',
    header: 'ATELIER DE PAPIER / CARE & PROVENANCE',
    points: [
      {
        index: '01',
        label: 'SOURCING',
        text: '100% recycled cotton rag, acid-free',
      },
      {
        index: '02',
        label: 'IMPRESSION',
        text: 'Hand-fed letterpress and offset on 350gsm fibrous paper',
      },
      {
        index: '03',
        label: 'PRESERVATION',
        text: 'Keep away from direct sunlight & high moisture',
      },
    ],
    paperHex: '#C48F75',
    inkHex: '#3D342E',
  },
} as const;



