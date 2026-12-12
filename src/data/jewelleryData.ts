export type JewelleryCategory = 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets';

export interface JewelleryCreation {
  id: string;
  name: string;
  category: JewelleryCategory;
  collection: string;
  designer: string;
  priceLabel: string;
  priceAmount: number;
  isNew?: boolean;
  isHighJewellery?: boolean;
  image: string;
  secondaryImage?: string;
  materials: string;
  origin: string;
  description: string;
}

export interface EditorialStory {
  id: string;
  kind: 'exhibition' | 'journal';
  kicker: string;
  date: string;
  readTime?: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  location?: string;
}

export interface DesignerCollaboration {
  id: string;
  name: string;
  specialty: string;
  location: string;
  description: string;
  image: string;
  showcaseNote: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/logo__3__a909497a.jpg',
  transparentLogo: '/assets/aistudio/hashimi_logo_5792px_transparent_d6189268.png',
  heroVideo: '/assets/aistudio/hashimi-showcase.mp4',
  heroVideoPoster: '/assets/aistudio/hero-video-poster.jpg',
  wordmarkVideo: '/assets/aistudio/hashimi-wordmark-loop.mp4',
  heroPortrait: '/assets/aistudio/SnapInsta-Ai_3769893724563006156_08b52477.jpg',
  highJewelleryBust: '/assets/aistudio/SnapInsta-Ai_3611115468999400201__1__4c15a193.jpg',
  featuredLifestyle: '/assets/aistudio/SnapInsta-Ai_3611115468999547239__1__41faf8a8.jpg',
  designersLifestyle: '/assets/aistudio/SnapInsta-Ai_3771675330533517707_dd4f3d2e.jpg',
  craftsmanshipMacro: '/assets/aistudio/SnapInsta-Ai_3611115468999412045__1__8c3f8c08.jpg',
};

export const COLLECTION_CATEGORIES: {
  category: JewelleryCategory;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    category: 'Rings',
    title: 'Rings',
    subtitle: 'Natural Pearl & Diamond Silhouettes',
    image: '/assets/aistudio/SnapInsta-Ai_3585163263113395154_37ef0e34.jpg',
  },
  {
    category: 'Necklaces',
    title: 'Necklaces',
    subtitle: 'Multi-Strand Pearls & Emerald Drops',
    image: '/assets/aistudio/SnapInsta-Ai_3582249413644677347_a100fdd5.jpg',
  },
  {
    category: 'Earrings',
    title: 'Earrings',
    subtitle: 'Filigree Chandeliers & Gemstone Hoops',
    image: '/assets/aistudio/SnapInsta-Ai_3769893724638484323_99b555c1.jpg',
  },
  {
    category: 'Bracelets',
    title: 'Bracelets',
    subtitle: 'Hand-Woven Gold & Emerald Suites',
    image: '/assets/aistudio/SnapInsta-Ai_3568555975455757390_670254ca.jpg',
  },
];

export const CREATIONS: JewelleryCreation[] = [
  {
    id: 'alh-pearl-emerald-lariat',
    name: 'Zumorrod Pearl Tassel Lariat',
    category: 'Necklaces',
    collection: 'High Jewellery',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 6,850',
    priceAmount: 6850,
    isNew: true,
    isHighJewellery: true,
    image: '/assets/aistudio/SnapInsta-Ai_3611115468999400201__1__4c15a193.jpg',
    secondaryImage: '/assets/aistudio/SnapInsta-Ai_3611115468999547239__1__41faf8a8.jpg',
    materials: 'Natural Bahraini Seed Pearls, Carved Emeralds, Baguette Rubies, 18k Yellow Gold',
    origin: 'Manama Atelier, Bahrain',
    description:
      'Hand-strung multi-strand natural seed pearls suspending faceted Zambian emerald beads collared with pavé diamonds and calibre-cut rubies, finishing in a cascading pearl tassel.',
  },
  {
    id: 'alh-pink-diamond-heart',
    name: 'Rose Heart Diamond Suite',
    category: 'Necklaces',
    collection: 'Privé Fine Jewellery',
    designer: 'Privé Fine Jewellery',
    priceLabel: 'BHD 4,900',
    priceAmount: 4900,
    isNew: true,
    isHighJewellery: true,
    image: '/assets/aistudio/SnapInsta-Ai_3771675330541850598_34ffc928.jpg',
    secondaryImage: '/assets/aistudio/SnapInsta-Ai_3771675330634144132_6e65a915.jpg',
    materials: 'Fancy Pink Heart-Cut Diamonds, White Pavé Diamonds, 18k White Gold',
    origin: 'Exclusively at Al Hashimi Pearls',
    description:
      'A poetic pairing of rare fancy pink heart-cut diamonds framed in a double halo of micro-pavé white diamonds, designed for effortless radiance from day to evening.',
  },
  {
    id: 'alh-pearl-feather-ring',
    name: 'Plume de Perle Ruby Ring',
    category: 'Rings',
    collection: 'Signature Pearls',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 1,450',
    priceAmount: 1450,
    isNew: false,
    image: '/assets/aistudio/SnapInsta-Ai_3585163263146950892_adbb6c2e.jpg',
    materials: 'Natural Bahraini Seed Pearls, Marquise Pink Sapphires & Rubies, 18k Gold',
    origin: 'Manama Atelier, Bahrain',
    description:
      'Sculpted as a sweeping arc across the finger, luminous natural pearls cradle marquise-cut rubies and pink sapphires in warm 18k gold.',
  },
  {
    id: 'alh-filigree-emerald-chandeliers',
    name: 'Al Qasr Filigree Chandeliers',
    category: 'Earrings',
    collection: 'Heritage Couture',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 3,200',
    priceAmount: 3200,
    isNew: false,
    isHighJewellery: true,
    image: '/assets/aistudio/SnapInsta-Ai_3568555975489108236_377fbf78.jpg',
    secondaryImage: '/assets/aistudio/SnapInsta-Ai_3568555975455757390_670254ca.jpg',
    materials: '21k & 18k Handcrafted Gold Filigree, Natural Seed Pearls, Cabochon Emeralds',
    origin: 'Bahrain Heritage Collection',
    description:
      'Openwork gold lattice traced with hand-selected seed pearls and vibrant emerald drops, celebrating centuries-old Gulf goldsmithing in a weightless silhouette.',
  },
  {
    id: 'alh-royal-ruby-pearl-band',
    name: 'Sovereign Pearl & Ruby Band',
    category: 'Rings',
    collection: 'Signature Pearls',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 1,850',
    priceAmount: 1850,
    isNew: true,
    image: '/assets/aistudio/SnapInsta-Ai_3585163263113395154_37ef0e34.jpg',
    materials: 'Marquise Pigeon-Blood Rubies, Natural Pearls, 18k Yellow Gold',
    origin: 'Manama Atelier, Bahrain',
    description:
      'Twin borders of lustrous seed pearls frame an architectural row of deep crimson marquise rubies set in satin-finished 18k gold.',
  },
  {
    id: 'alh-brushed-signet-trio',
    name: 'Atelier Brushed Gold Signets',
    category: 'Rings',
    collection: 'Privé Fine Jewellery',
    designer: 'Privé Fine Jewellery',
    priceLabel: 'BHD 2,650',
    priceAmount: 2650,
    isNew: true,
    image: '/assets/aistudio/SnapInsta-Ai_3771675330533485578_9feb7eb9.jpg',
    materials: 'Step-Cut & Portrait Diamonds, Hand-Brushed 18k Yellow Gold',
    origin: 'Exclusively at Al Hashimi Pearls',
    description:
      'Architectural satin-brushed 18k gold signet rings crowned with geometric old-world diamond cuts and delicate pavé diamond halos.',
  },
  {
    id: 'alh-ena-emerald-hoops',
    name: 'Pavé & Emerald Statement Hoops',
    category: 'Earrings',
    collection: 'Designer Collaborations',
    designer: 'Ena J Singh',
    priceLabel: 'BHD 3,950',
    priceAmount: 3950,
    isNew: true,
    isHighJewellery: true,
    image: '/assets/aistudio/SnapInsta-Ai_3769893724638484323_99b555c1.jpg',
    materials: 'Calibre-Cut Emeralds, Micro-Pavé Diamonds, 18k White & Rose Gold',
    origin: 'Ena J Singh × Al Hashimi Pearls',
    description:
      'Bold oval hoops seamlessly uniting an outer row of square-cut vivid emeralds with a luminous inner ribbon of snow-set white diamonds.',
  },
  {
    id: 'alh-emerald-lace-choker',
    name: 'Jardin Architectural Emerald Choker',
    category: 'Necklaces',
    collection: 'Designer Collaborations',
    designer: 'Ena J Singh',
    priceLabel: 'Price Upon Request',
    priceAmount: 14500,
    isHighJewellery: true,
    image: '/assets/aistudio/SnapInsta-Ai_3769893724571407142_484a2a90.jpg',
    materials: 'Octagonal Colombian Emeralds, Marquise & Round Diamonds, 18k Gold',
    origin: 'Ena J Singh × Al Hashimi Pearls',
    description:
      'Interlocking ribbons of diamond-set gold lace frame seven matched octagonal emeralds in an articulated choker crafted for red-carpet poise.',
  },
  {
    id: 'alh-pearl-cuff-bracelet',
    name: 'Al Qasr Emerald & Pearl Bracelet',
    category: 'Bracelets',
    collection: 'Heritage Couture',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 2,950',
    priceAmount: 2950,
    isNew: false,
    image: '/assets/aistudio/SnapInsta-Ai_3568555975455757390_670254ca.jpg',
    materials: '18k Filigree Gold, Natural Seed Pearls, Oval Emeralds',
    origin: 'Manama Atelier, Bahrain',
    description:
      'Articulated teardrop filigree links hand-bordered with natural pearls and centered with vivid emeralds for fluid wrist movement.',
  },
  {
    id: 'alh-sapphire-clasp-strand',
    name: 'Royal Five-Strand Pearl Sautoir',
    category: 'Necklaces',
    collection: 'Signature Pearls',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 5,400',
    priceAmount: 5400,
    isHighJewellery: true,
    image: '/assets/aistudio/SnapInsta-Ai_3582249413644677347_a100fdd5.jpg',
    materials: 'Natural Gulf Baroque Pearls, Cabochon Blue Sapphire, Emerald Clasp, 18k Gold',
    origin: 'Manama Atelier, Bahrain',
    description:
      'Five graduated strands of organically luminous natural pearls gathered by an heirloom gold clasp set with cabochon sapphire and emeralds.',
  },
  {
    id: 'alh-rose-cut-pearl-ring',
    name: 'Lumière Rose-Cut & Pearl Band',
    category: 'Rings',
    collection: 'Signature Pearls',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'BHD 980',
    priceAmount: 980,
    isNew: true,
    image: '/assets/aistudio/SnapInsta-Ai_3594401687762415358_14287e3b.jpg',
    materials: 'Rose-Cut White Diamonds, Natural Seed Pearls, 18k Yellow Gold',
    origin: 'Manama Atelier, Bahrain',
    description:
      'A double-row stacking creation pairing the watery shimmer of graduated rose-cut diamonds beside a delicate gallery of natural pearls.',
  },
  {
    id: 'alh-white-gold-pearl-rings',
    name: 'Noor Pearl Constellation Rings',
    category: 'Rings',
    collection: 'Modern Pearls',
    designer: 'Al Hashimi Atelier',
    priceLabel: 'From BHD 790',
    priceAmount: 790,
    image: '/assets/aistudio/SnapInsta-Ai_3623720195952012184_4b26e779.jpg',
    materials: 'Lustrous Natural Pearls, 18k White Gold',
    origin: 'Manama Atelier, Bahrain',
    description:
      'Sculptural cup-set pearls arranged in asymmetric clusters and graduated curves in polished 18k white gold.',
  },
];

export const DESIGNERS: DesignerCollaboration[] = [
  {
    id: 'prive-fine-jewellery',
    name: 'Privé Fine Jewellery',
    specialty: 'Fancy-Color Diamonds & Architectural Signets',
    location: 'Hall 6, B-21 · Jewellery Arabia',
    description:
      'Exclusively curated at Al Hashimi Pearls, Privé Fine Jewellery pairs rare fancy pink diamonds and bespoke hand-chains with contemporary architectural goldwork.',
    image: '/assets/aistudio/SnapInsta-Ai_3771675330634144132_6e65a915.jpg',
    showcaseNote: 'Exclusively at Al Hashimi Pearls',
  },
  {
    id: 'ena-j-singh',
    name: 'Ena J Singh',
    specialty: 'High Jewellery Emeralds & Sculptural Chokers',
    location: 'Hall 6, B-21 · Jewellery Arabia',
    description:
      'Celebrated for fluid diamond latticework and matched Colombian emeralds, Ena J Singh brings bold contemporary high jewellery exclusively to Al Hashimi clients.',
    image: '/assets/aistudio/SnapInsta-Ai_3769893724571407142_484a2a90.jpg',
    showcaseNote: 'Limited Capsule Collection',
  },
  {
    id: 'al-hashimi-atelier',
    name: 'Al Hashimi Heritage Atelier',
    specialty: 'Natural Bahraini Pearls & Bespoke High Jewellery',
    location: 'Manama Flagship Salon, Bahrain',
    description:
      'Rooted in Gulf pearling heritage, our master jewellers hand-select natural pearls for lustre, orient, and symmetry before setting them in 18k and 21k gold.',
    image: '/assets/aistudio/SnapInsta-Ai_3611115468999412045__1__8c3f8c08.jpg',
    showcaseNote: 'Bespoke Commissions',
  },
];

export const EXHIBITIONS_AND_JOURNAL: EditorialStory[] = [
  {
    id: 'jewellery-arabia-2026',
    kind: 'exhibition',
    kicker: 'Exhibition',
    date: 'November 2026',
    location: 'Exhibition World Bahrain · Hall 6, Stand B-21',
    title: 'Al Hashimi Pearls at Jewellery Arabia',
    excerpt:
      'Presenting exclusive capsules from Privé Fine Jewellery and Ena J Singh alongside our newest natural Bahraini pearl high jewellery suites.',
    body: [
      'Each year, Jewellery Arabia brings collectors, connoisseurs, and master houses together in Manama. At Hall 6, Stand B-21, Al Hashimi Pearls unveils an intimate salon dedicated to rare natural pearls and extraordinary coloured gemstones.',
      'This season highlights two exclusive collaborations: Privé Fine Jewellery—featuring fancy pink diamonds, brushed-gold signets, and emerald hand-chains—and Ena J Singh’s sculptural emerald and diamond chokers.',
      'Private appointments are available throughout the exhibition for collectors wishing to experience bespoke pearl matching and one-of-a-kind high jewellery viewings.',
    ],
    image: '/assets/aistudio/SnapInsta-Ai_3771675330533517707_dd4f3d2e.jpg',
  },
  {
    id: 'private-salon-bahrain',
    kind: 'exhibition',
    kicker: 'Private Salon',
    date: 'Autumn / Winter 2026',
    location: 'Manama Flagship · Bahrain',
    title: 'Private High Jewellery Viewings & Bespoke Bridal Suites',
    excerpt:
      'Experience tailored pearl curation, multi-strand sautoirs, and heirloom filigree sets crafted to order in our Bahrain salon.',
    body: [
      'True high jewellery begins with conversation. Inside the Al Hashimi Pearls salon, clients explore matched strands of natural seed pearls alongside certified emeralds, Burmese rubies, and rose-cut diamonds.',
      'Our master setters collaborate directly with brides and collectors to calibrate proportions, clasp motifs, and gemstone hues for heirloom pieces meant to be worn across generations.',
    ],
    image: '/assets/aistudio/SnapInsta-Ai_3568555975455757390_670254ca.jpg',
  },
  {
    id: 'journal-orient-of-pearls',
    kind: 'journal',
    kicker: 'Craftsmanship',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'The Quiet Radiance of Natural Bahraini Pearls',
    excerpt:
      'How master graders evaluate orient, skin texture, and warm rose-ivory overtones when assembling a multi-strand tassel necklace.',
    body: [
      'No two natural pearls share an identical silhouette or inner glow. Known as orient, that soft prism beneath the nacre is what distinguishes an heirloom Gulf pearl from every other gem in nature.',
      'Assembling a single multi-strand choker or tassel sautoir can require months—sometimes years—of patient matching by eye under natural north light. Each bead is graded for tonal harmony before being silk-knotted and anchored with gold and gemstone caps.',
    ],
    image: '/assets/aistudio/SnapInsta-Ai_3611115468999412045__1__8c3f8c08.jpg',
  },
  {
    id: 'journal-emerald-filigree',
    kind: 'journal',
    kicker: 'Design Edit',
    date: 'September 2026',
    readTime: '3 min read',
    title: 'Emeralds, Rubies & Openwork Gold: Heritage Reimagined',
    excerpt:
      'Exploring how delicate filigree geometry and modern emerald cuts bring lightness to statement high jewellery.',
    body: [
      'Statement jewellery is at its most captivating when it moves effortlessly with the wearer. By pairing airy gold filigree with precisely calibrated emeralds and seed-pearl borders, weight gives way to grace.',
      'Whether worn as dramatic chandelier earrings or stacked as ruby-and-pearl rings, every curve balances historic Gulf ornamentation with crisp contemporary proportion.',
    ],
    image: '/assets/aistudio/SnapInsta-Ai_3582249413636433069_e2fa92ac.jpg',
  },
  {
    id: 'journal-rose-cut-diamonds',
    kind: 'journal',
    kicker: 'Gemstones',
    date: 'August 2026',
    readTime: '5 min read',
    title: 'Candlelight Sparkle: Why Collectors Return to Rose-Cut & Fancy Diamonds',
    excerpt:
      'From ancient flat-backed rose cuts to rare fancy pink hearts, discover the subtler, more romantic vocabulary of diamond light.',
    body: [
      'Before modern brilliant faceting, diamonds were shaped to catch the warm flicker of candlelight. Rose-cut stones offer broad, glassy planes that glow serenely beside the soft sheen of natural pearls.',
      'Paired with modern micro-pavé halos or satin-brushed 18k gold signets, these historic cuts bring unmistakable individuality to contemporary fine jewellery.',
    ],
    image: '/assets/aistudio/SnapInsta-Ai_3771675330541902705_2ac92d08.jpg',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: '/assets/aistudio/SnapInsta-Ai_3611115468999400201__1__4c15a193.jpg',
    caption: 'Multi-strand pearl & carved emerald tassel necklace from the High Jewellery Edit.',
  },
  {
    id: 'ig-2',
    image: '/assets/aistudio/SnapInsta-Ai_3771675330634144132_6e65a915.jpg',
    caption: 'Privé Fine Jewellery fancy pink diamond halo rings, exclusively at Al Hashimi Pearls.',
  },
  {
    id: 'ig-3',
    image: '/assets/aistudio/SnapInsta-Ai_3769893724638484323_99b555c1.jpg',
    caption: 'Ena J Singh emerald & pavé diamond hoops showcased at Jewellery Arabia.',
  },
  {
    id: 'ig-4',
    image: '/assets/aistudio/SnapInsta-Ai_3585163263146950892_adbb6c2e.jpg',
    caption: 'Plume de Perle ring in natural seed pearls, rubies, and 18k gold.',
  },
  {
    id: 'ig-5',
    image: '/assets/aistudio/SnapInsta-Ai_3582249413644677347_a100fdd5.jpg',
    caption: 'Five-strand natural pearl sautoir with cabochon sapphire & emerald clasp.',
  },
  {
    id: 'ig-6',
    image: '/assets/aistudio/SnapInsta-Ai_3594401687762415358_14287e3b.jpg',
    caption: 'Lumière rose-cut diamond and pearl eternity ring crafted in warm 18k gold.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-natural-pearls',
    question: 'Are the pearls featured at Al Hashimi Pearls certified natural pearls?',
    answer:
      'Yes. Our heritage and high jewellery collections showcase natural Bahraini and Gulf pearls individually graded for orient, lustre, and symmetry. Significant pearl creations are accompanied by independent gemological laboratory certification verifying natural provenance.',
  },
  {
    id: 'faq-bespoke-commissions',
    question: 'Do you accept bespoke high jewellery and bridal commissions?',
    answer:
      'Yes. Clients may work directly with our Manama atelier to commission bespoke multi-strand pearl sautoirs, bridal filigree suites, or custom emerald, ruby, and diamond settings tailored to personal measurements and heirloom gemstones.',
  },
  {
    id: 'faq-collaborations',
    question: 'Are Privé Fine Jewellery and Ena J Singh collections available exclusively through Al Hashimi?',
    answer:
      'Selected capsules from Privé Fine Jewellery and Ena J Singh are curated exclusively for Al Hashimi Pearls clients in Bahrain, presented at our private salon and at Jewellery Arabia (Hall 6, Stand B-21).',
  },
  {
    id: 'faq-private-viewings',
    question: 'How can I arrange a private viewing or international concierge consultation?',
    answer:
      'You may add pieces of interest to your Selection Bag and submit a Private Viewing request, or open our Contact Salon modal to schedule an in-person appointment in Manama or a dedicated virtual presentation.',
  },
  {
    id: 'faq-care-maintenance',
    question: 'How should natural pearl and gemstone jewellery be cared for?',
    answer:
      'Natural pearls should always be put on last—after perfumes, cosmetics, and hairspray—and wiped gently with a soft chamois cloth after wear. We also provide complimentary annual restringing checks and ultrasonic gemstone cleaning for all house creations.',
  },
];

