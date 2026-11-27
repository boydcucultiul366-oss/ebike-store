export type ProductCategory = "city" | "mountain" | "folding" | "hybrid";

export type ProductAvailability = "in_stock" | "out_of_stock";

export interface ProductSpecs {
  motor: string;
  battery: string;
  range: string;
  topSpeed: string;
  brakes: string;
  wheelSize: string;
  chargingTime: string;
  maxLoadKg: number;
  warranty: string;
  roadLegalNote: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  title: string;
  shortTagline: string;
  category: ProductCategory;
  productType: string;
  description: string;
  price: number;
  availability: ProductAvailability;
  condition: "new";
  brand: string;
  mpn: string;
  gtin?: string;
  identifierExists: boolean;
  color: string;
  frameSize: string;
  weightKg: number;
  images: {
    primary: string;
    gallery: string[];
  };
  specs: ProductSpecs;
  inTheBox: string[];
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  city: "Bysykkel",
  mountain: "Terrengsykkel",
  folding: "Sammenleggbar",
  hybrid: "Sport & Hybrid",
};

export const PRODUCTS: Product[] = [
  {
    id: "EBK-001",
    sku: "EBK-001",
    slug: "fjord-s1-250w-lavt-innsteg-bysykkel",
    title: "E-Bike Fjord S1 250W Lavt Innsteg Bysykkel",
    shortTagline:
      "Komfortabel bysykkel med lavt innsteg, dempegaffel og bagasjebrett.",
    category: "city",
    productType: "El-sykler > Bysykler",
    description:
      "E-Bike Fjord S1 er utviklet for behagelig hverdagspendling i norske byer. Den lave innstegsrammen i matt sort med brune komfortdetaljer gir oppreist sittestilling, mens 250W krankmotor og integrert batteri tar deg uanstrengt opp bratte bakker. Leveres komplett med skjermer, bagasjebrett og LED-lykter.",
    price: 18490,
    availability: "in_stock",
    condition: "new",
    brand: "E-Bike",
    mpn: "EBK-FJS1-250",
    identifierExists: false,
    color: "Matt Sort / Brun sal",
    frameSize: "S/M (155–185 cm)",
    weightKg: 23.4,
    images: {
      primary: "/images/bikes/ebk-001-main.jpg",
      gallery: [
        "/images/bikes/ebk-001-main.jpg",
        "/images/bikes/ebk-001-front.jpg",
        "/images/bikes/ebk-001-rear.jpg",
      ],
    },
    specs: {
      motor: "250W børsteløs krankmotor med 5 assistansenivåer (55 Nm)",
      battery: "36V 14,5Ah (522 Wh) integrert, avtakbart litiumbatteri",
      range: "70–100 km per lading (avhengig av assistansenivå og terreng)",
      topSpeed: "25 km/t (lovlig pedalassistanse)",
      brakes: "Hydrauliske skivebremser foran og bak (160 mm)",
      wheelSize: "28 tommer med punkteringsbeskyttede bydekk",
      chargingTime: "4–5 timer med inkludert 230V lader",
      maxLoadKg: 125,
      warranty: "2 års garanti og 5 års reklamasjonsrett i Norge",
      roadLegalNote:
        "Godkjent for bruk på offentlig vei i Norge (EN 15194 / 250W / maks 25 km/t assistanse).",
    },
    inTheBox: [
      "E-Bike Fjord S1 (85 % ferdigmontert)",
      "36V 14,5Ah integrert batteri + 2 nøkler",
      "230V batterilader",
      "Bagasjebrett (maks 25 kg), skjermer og integrert LED-lys",
      "Verktøysett og brukermanual på norsk",
    ],
    featured: true,
  },
  {
    id: "EBK-002",
    sku: "EBK-002",
    slug: "tind-m1-250w-terreng-elsykkel",
    title: "E-Bike Tind M1 250W Terreng El-sykkel",
    shortTagline:
      "Kraftig hardtail terrengsykkel med krankmotor og 29-tommers knastedekk.",
    category: "mountain",
    productType: "El-sykler > Terrengsykler",
    description:
      "E-Bike Tind M1 er bygget for norske skogsstier, grusveier og krevende stigninger. Med responsiv 250W krankmotor (80 Nm), låsbar dempegaffel og kraftige 29-tommers terrengdekk får du full kontroll og naturlig tråkkfølelse i krevende terreng.",
    price: 24990,
    availability: "in_stock",
    condition: "new",
    brand: "E-Bike",
    mpn: "EBK-TDM1-250",
    identifierExists: false,
    color: "Sølvgrå / Matt Sort",
    frameSize: "M/L (168–194 cm)",
    weightKg: 23.2,
    images: {
      primary: "/images/bikes/ebk-002-main.jpg",
      gallery: [
        "/images/bikes/ebk-002-main.jpg",
        "/images/bikes/ebk-002-front.jpg",
        "/images/bikes/ebk-002-rear.jpg",
      ],
    },
    specs: {
      motor: "250W krankmotor med dreiemomentsensor (80 Nm)",
      battery: "36V 17,5Ah (630 Wh) integrert rammebatteri",
      range: "75–115 km per lading",
      topSpeed: "25 km/t (lovlig pedalassistanse)",
      brakes: "Hydrauliske skivebremser foran og bak (180 mm)",
      wheelSize: "29 tommer terrengdekk",
      chargingTime: "5–6 timer",
      maxLoadKg: 130,
      warranty: "2 års garanti og 5 års reklamasjonsrett i Norge",
      roadLegalNote:
        "Godkjent for bruk på offentlig vei i Norge (EN 15194 / 250W / maks 25 km/t assistanse).",
    },
    inTheBox: [
      "E-Bike Tind M1 (85 % ferdigmontert)",
      "36V 17,5Ah integrert batteri + 2 nøkler",
      "230V batterilader",
      "Pedaler, reflekser og ringeklokke",
      "Verktøysett og brukermanual på norsk",
    ],
    featured: true,
  },
  {
    id: "EBK-003",
    sku: "EBK-003",
    slug: "nordby-w1-250w-pendler-bysykkel",
    title: "E-Bike Nordby W1 250W Pendler Bysykkel",
    shortTagline:
      "Stilren perlehvit bysykkel med helintegrert batteri og ren skandinavisk design.",
    category: "city",
    productType: "El-sykler > Bysykler",
    description:
      "E-Bike Nordby W1 forener moderne skandinavisk rammekonstruksjon med driftssikker elektrisk assistanse. Den lette aluminiumsrammen i perlehvit har fullstendig integrert batteri, dempegaffel for ujevnt underlag og hydrauliske skivebremser for trygg oppbremsing i all slags vær.",
    price: 19990,
    availability: "in_stock",
    condition: "new",
    brand: "E-Bike",
    mpn: "EBK-NBW1-250",
    identifierExists: false,
    color: "Perlehvit",
    frameSize: "M/L (165–190 cm)",
    weightKg: 21.9,
    images: {
      primary: "/images/bikes/ebk-003-main.jpg",
      gallery: [
        "/images/bikes/ebk-003-main.jpg",
        "/images/bikes/ebk-003-front.jpg",
        "/images/bikes/ebk-003-rear.jpg",
      ],
    },
    specs: {
      motor: "250W børsteløs motor med dreiemomentsensor (50 Nm)",
      battery: "36V 14Ah (504 Wh) helintegrert, låsbart litiumbatteri",
      range: "65–95 km per lading",
      topSpeed: "25 km/t (lovlig pedalassistanse)",
      brakes: "Hydrauliske skivebremser (160 mm)",
      wheelSize: "28 tommer allværsdekk",
      chargingTime: "4–5 timer",
      maxLoadKg: 120,
      warranty: "2 års garanti og 5 års reklamasjonsrett i Norge",
      roadLegalNote:
        "Godkjent for bruk på offentlig vei i Norge (EN 15194 / 250W / maks 25 km/t assistanse).",
    },
    inTheBox: [
      "E-Bike Nordby W1 (85 % ferdigmontert)",
      "36V 14Ah integrert batteri + 2 nøkler",
      "230V batterilader",
      "Skjermer, bagasjebrett og integrerte LED-lykter",
      "Verktøysett og brukermanual på norsk",
    ],
    featured: true,
  },
  {
    id: "EBK-004",
    sku: "EBK-004",
    slug: "kompakt-k1-250w-sammenleggbar-elsykkel",
    title: "E-Bike Kompakt K1 250W Sammenleggbar El-sykkel",
    shortTagline:
      "Legges sammen på 15 sekunder — perfekt for bobil, båt, tog og leilighet.",
    category: "folding",
    productType: "El-sykler > Sammenleggbare El-sykler",
    description:
      "E-Bike Kompakt K1 er en lett og solid sammenleggbar el-sykkel i matt sort. Den foldes raskt sammen for enkel oppbevaring i bagasjerom, bobil eller gang, og leveres ferdig utstyrt med kraftig frontlykt, bakre bagasjebrett og skivebremser.",
    price: 15490,
    availability: "in_stock",
    condition: "new",
    brand: "E-Bike",
    mpn: "EBK-KK1-250",
    identifierExists: false,
    color: "Matt Sort",
    frameSize: "One Size (150–192 cm)",
    weightKg: 19.8,
    images: {
      primary: "/images/bikes/ebk-004-main.jpg",
      gallery: [
        "/images/bikes/ebk-004-main.jpg",
        "/images/bikes/ebk-004-front.jpg",
        "/images/bikes/ebk-004-folded.jpg",
      ],
    },
    specs: {
      motor: "250W børsteløs navmotor (42 Nm)",
      battery: "36V 10,4Ah (374 Wh) skjult rammebatteri",
      range: "45–75 km per lading",
      topSpeed: "25 km/t (lovlig pedalassistanse)",
      brakes: "Skivebremser foran og bak (160 mm)",
      wheelSize: "20 tommer brede bydekk",
      chargingTime: "4–5 timer",
      maxLoadKg: 115,
      warranty: "2 års garanti og 5 års reklamasjonsrett i Norge",
      roadLegalNote:
        "Godkjent for bruk på offentlig vei i Norge (EN 15194 / 250W / maks 25 km/t assistanse).",
    },
    inTheBox: [
      "E-Bike Kompakt K1 (ferdig sammenleggbar)",
      "36V 10,4Ah batteri + 2 nøkler",
      "230V batterilader",
      "Bagasjebrett, skjermer og LED front- og baklykt",
      "Verktøysett og brukermanual på norsk",
    ],
    featured: true,
  },
  {
    id: "EBK-005",
    sku: "EBK-005",
    slug: "kyst-r1-250w-sport-hybrid-elsykkel",
    title: "E-Bike Kyst R1 250W Sport Hybrid El-sykkel",
    shortTagline:
      "Rask og sporty hybrid-elsykkel i metallic blå for landevei og langpendling.",
    category: "hybrid",
    productType: "El-sykler > Sport & Hybrid",
    description:
      "E-Bike Kyst R1 er konstruert for deg som ønsker en lett, effektiv og sporty el-sykkel til lengre pendleretapper og treningsturer langs kyst og landevei. Med aerodynamisk ramme i metallic blå, krankmotor og brede helårssykling-dekk får du lav rullemotstand og høy komfort.",
    price: 21990,
    availability: "in_stock",
    condition: "new",
    brand: "E-Bike",
    mpn: "EBK-KYR1-250",
    identifierExists: false,
    color: "Metallic Blå",
    frameSize: "M/L (168–192 cm)",
    weightKg: 20.6,
    images: {
      primary: "/images/bikes/ebk-005-main.jpg",
      gallery: [
        "/images/bikes/ebk-005-main.jpg",
        "/images/bikes/ebk-005-front.jpg",
        "/images/bikes/ebk-005-rear.jpg",
      ],
    },
    specs: {
      motor: "250W lettvekts krankmotor med dreiemomentsensor (65 Nm)",
      battery: "36V 15Ah (540 Wh) integrert rammebatteri",
      range: "80–120 km per lading",
      topSpeed: "25 km/t (lovlig pedalassistanse)",
      brakes: "Hydrauliske skivebremser (160 mm)",
      wheelSize: "28 tommer raske hybriddekk",
      chargingTime: "4–5 timer",
      maxLoadKg: 125,
      warranty: "2 års garanti og 5 års reklamasjonsrett i Norge",
      roadLegalNote:
        "Godkjent for bruk på offentlig vei i Norge (EN 15194 / 250W / maks 25 km/t assistanse).",
    },
    inTheBox: [
      "E-Bike Kyst R1 (85 % ferdigmontert)",
      "36V 15Ah integrert batteri + 2 nøkler",
      "230V batterilader",
      "Heldekkende skjermer og pedaler",
      "Verktøysett og brukermanual på norsk",
    ],
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id || p.sku === id);
}
