export interface ClothingCategory {
  id: string;
  name: string;
  group: 'All' | 'Womens' | 'Mens' | 'Occasion';
  priceBand: string;
  fabricNote: string;
  description: string;
  image?: string;
  imageAlt?: string;
  swatches: { name: string; hex: string }[];
  featuredLooks: string[];
}

export interface JourneyStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export interface MirrorDemoScenario {
  id: string;
  label: string;
  occasion: string;
  budgetCap: string;
  fitProfile: string;
  stylePreference: string;
  recommendedOutfit: {
    title: string;
    pieces: string[];
    totalEstimate: string;
    rationale: string;
    colorStory: string;
    trialRoomNote: string;
  };
}

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
  contrastPoint: string;
}

export const STORE_IMAGES = {
  hero: '/src/assets/images/hero_fashion_store_1797525058869.jpg',
  smartMirror: '/src/assets/images/smart_mirror_concept_1797525060348.jpg',
  trialRoom: '/src/assets/images/smart_trial_room_1797525061868.jpg',
  ethnicParty: '/src/assets/images/collection_ethnic_party_1797525062325.jpg',
  westernCasual: '/src/assets/images/collection_western_casual_1797525061410.jpg',
  mensSeasonal: '/src/assets/images/collection_mens_seasonal_1797525061832.jpg',
} as const;

export const CLOTHING_CATEGORIES: ClothingCategory[] = [
  {
    id: 'womens-fashion',
    name: "Women's Fashion",
    group: 'Womens',
    priceBand: '₹799 – ₹2,499',
    fabricNote: 'Breathable cotton-linen & soft viscose blends',
    description:
      'Contemporary silhouettes tailored for Indian proportions across workdays, weekends, and celebrations without luxury markups.',
    image: STORE_IMAGES.westernCasual,
    imageAlt: 'Young Indian woman in a tailored sand-beige linen blazer and wide-leg trousers',
    swatches: [
      { name: 'Sand Beige', hex: '#D8CBB8' },
      { name: 'Ivory Chalk', hex: '#F6F3EC' },
      { name: 'Obsidian', hex: '#141414' },
    ],
    featuredLooks: ['Relaxed Linen Co-ords', 'Draped Midi Dresses', 'Tailored Culottes'],
  },
  {
    id: 'mens-fashion',
    name: "Men's Fashion",
    group: 'Mens',
    priceBand: '₹699 – ₹2,299',
    fabricNote: 'Combed cotton poplin & stretch twill',
    description:
      'Clean everyday staples, mandarin-collar overshirts, and structured chinos designed for effortless pairing inside the Smart Mirror room.',
    image: STORE_IMAGES.mensSeasonal,
    imageAlt: 'Young Indian man wearing a charcoal mandarin-collar linen overshirt and beige chinos',
    swatches: [
      { name: 'Charcoal Ink', hex: '#2B2B2B' },
      { name: 'Warm Stone', hex: '#DDD4C4' },
      { name: 'Raw Ecru', hex: '#EFECE6' },
    ],
    featuredLooks: ['Mandarin Overshirts', 'Tapered Stretch Chinos', 'Textured Polos'],
  },
  {
    id: 'ethnic-wear',
    name: 'Ethnic Wear',
    group: 'Occasion',
    priceBand: '₹999 – ₹2,999',
    fabricNote: 'Handloom-inspired slub cotton & subtle zari trim',
    description:
      'Refined kurtas, airy dupatta sets, and modern Indo-western layers crafted for family gatherings, festivals, and pujas.',
    image: STORE_IMAGES.ethnicParty,
    imageAlt: 'Young Indian woman in an ivory and subtle gold threadwork kurta set',
    swatches: [
      { name: 'Warm Ivory', hex: '#F4EFE4' },
      { name: 'Antique Gold', hex: '#B59449' },
      { name: 'Onyx', hex: '#181818' },
    ],
    featuredLooks: ['Zari-Trim Kurta Sets', 'A-Line Cotton Kurtis', 'Festive Nehru Jackets'],
  },
  {
    id: 'western-wear',
    name: 'Western Wear',
    group: 'Womens',
    priceBand: '₹899 – ₹2,399',
    fabricNote: 'Structured crepe, denim & lightweight suiting',
    description:
      'Sharp blazers, crisp button-downs, and high-rise denim silhouettes curated to match your posture and preferred drape.',
    swatches: [
      { name: 'Camel Taupe', hex: '#C7B59B' },
      { name: 'Chalk White', hex: '#FAFAFA' },
      { name: 'Pitch Black', hex: '#111111' },
    ],
    featuredLooks: ['Single-Breasted Blazers', 'Pleated Trousers', 'Minimalist Tops'],
  },
  {
    id: 'casual-wear',
    name: 'Casual Wear',
    group: 'Mens',
    priceBand: '₹499 – ₹1,499',
    fabricNote: '240 GSM organic-feel jersey & washed twill',
    description:
      'Relaxed weekend tees, camp-collar shirts, and easy overshirts built to mix and match across budgets.',
    swatches: [
      { name: 'Oatmeal', hex: '#E5DEC9' },
      { name: 'Graphite', hex: '#383633' },
      { name: 'Soft Brass', hex: '#C5A869' },
    ],
    featuredLooks: ['Boxy Cotton Tees', 'Camp-Collar Shirts', 'Utility Overshirts'],
  },
  {
    id: 'daily-wear',
    name: 'Daily Wear',
    group: 'Womens',
    priceBand: '₹549 – ₹1,599',
    fabricNote: 'Pre-shrunk breathable cotton for Indian weather',
    description:
      'Campus, commute, and desk-friendly essentials engineered for humid summers, daily wearability, and easy care.',
    swatches: [
      { name: 'Alabaster', hex: '#F3EFE7' },
      { name: 'Warm Clay', hex: '#B8A68E' },
      { name: 'Ink Black', hex: '#1A1A1A' },
    ],
    featuredLooks: ['Everyday Straight Kurtas', 'Breezy Cotton Shirts', 'Pull-On Trousers'],
  },
  {
    id: 'party-wear',
    name: 'Party Wear',
    group: 'Occasion',
    priceBand: '₹1,299 – ₹2,999',
    fabricNote: 'Satin-finish modal, metallic accents & fluid drape',
    description:
      'Evening-ready co-ords, draped silhouettes, and structured shirts that deliver standout presence while staying budget-conscious.',
    swatches: [
      { name: 'Midnight Black', hex: '#0F0F0F' },
      { name: 'Champagne Gold', hex: '#C8AE6E' },
      { name: 'Pearl Ivory', hex: '#F7F4EE' },
    ],
    featuredLooks: ['Satin Wrap Tops', 'Structured Evening Shirts', 'Gold-Accented Sets'],
  },
  {
    id: 'seasonal-collections',
    name: 'Seasonal Collections',
    group: 'Occasion',
    priceBand: '₹799 – ₹2,699',
    fabricNote: 'Monsoon-ready quick-dry weaves & winter layering knits',
    description:
      'Focused capsule drops adapted to Indian seasons—airy summer linens, monsoon-friendly fabrics, and festive winter layers.',
    swatches: [
      { name: 'Dune Beige', hex: '#D4C5AF' },
      { name: 'Espresso Ink', hex: '#23201C' },
      { name: 'Burnished Gold', hex: '#9E7D34' },
    ],
    featuredLooks: ['Summer Linen Capsule', 'Festive Gold Edit', 'Light Layering Knits'],
  },
];

export const CUSTOMER_JOURNEY: JourneyStep[] = [
  {
    stepNumber: '01',
    title: 'Explore Clothing Collections',
    subtitle: 'Browse curated racks by occasion & price',
    description:
      'Walk through clearly organized Women’s, Men’s, Ethnic, Western, Daily, and Party edits with transparent price bands designed for everyday Indian budgets.',
    detail: 'Curated tactile racks · Clear INR price transparency',
  },
  {
    stepNumber: '02',
    title: 'Enter the AI Recommendation Room',
    subtitle: 'Step into a quiet smart mirror suite',
    description:
      'Rather than wandering aisles overwhelmed by choice, step into our dedicated recommendation space before you even carry garments to a trial room.',
    detail: 'Planned private consultation bay · Zero pressure browsing',
  },
  {
    stepNumber: '03',
    title: 'Get Personalized Outfit Suggestions',
    subtitle: 'Mirror guidance tailored to fit & budget',
    description:
      'The planned Smart Mirror evaluates your stated occasion, preferred silhouette, approximate measurements, and budget cap to suggest cohesive looks in stock.',
    detail: 'Planned body-proportion mapping · Budget-aware pairing',
  },
  {
    stepNumber: '04',
    title: 'Try Your Favorite Outfits',
    subtitle: 'Calm, spacious Smart Trial Rooms',
    description:
      'Take your shortlisted outfits into a private, comfortably lit Smart Trial Room designed with seating, warm vanity lighting, and room to compare fits.',
    detail: 'Separate modern suites · Flattering ambient lighting',
  },
  {
    stepNumber: '05',
    title: 'Find Your Perfect Style',
    subtitle: 'Decide with confidence, within budget',
    description:
      'Leave with clothes that genuinely suit your frame, skin undertone, and calendar—removing guesswork and impulse regrets.',
    detail: 'Confident fit · Affordable everyday pricing',
  },
];

export const MIRROR_DEMO_SCENARIOS: MirrorDemoScenario[] = [
  {
    id: 'festive-budget',
    label: 'Festive Evening',
    occasion: 'Family Celebration / Festive Dinner',
    budgetCap: 'Under ₹2,200',
    fitProfile: 'Relaxed Straight Fit · Size M',
    stylePreference: 'Contemporary Ethnic',
    recommendedOutfit: {
      title: 'Ivory Zari-Border Kurta & Tapered Pant Set',
      pieces: [
        'Slub-cotton ivory straight kurta with subtle gold neckline motif (₹1,199)',
        'Breathable matching ankle-length cotton trousers (₹599)',
        'Sheer tissue-trimmed stole in warm champagne (₹349)',
      ],
      totalEstimate: '₹2,147',
      rationale:
        'Vertical neckline embroidery elongates proportions while warm ivory and muted gold complement warm lighting without exceeding your ₹2,200 cap.',
      colorStory: 'Warm Ivory · Subtle Gold · Sand',
      trialRoomNote: 'Ready in Trial Suite 02 · Warm evening lighting preset',
    },
  },
  {
    id: 'work-smart',
    label: 'Work & Campus',
    occasion: 'Office Presentation / Smart Casual',
    budgetCap: 'Under ₹2,500',
    fitProfile: 'Tailored Structured Fit · Size S/M',
    stylePreference: 'Minimalist Western',
    recommendedOutfit: {
      title: 'Sand Linen Blazer & Crisp Cotton Pairing',
      pieces: [
        'Unlined sand-beige cotton-linen single-breasted blazer (₹1,399)',
        'Heavyweight chalk-white crew tee (₹449)',
        'High-rise pleated wide-leg trousers in stone (₹649)',
      ],
      totalEstimate: '₹2,497',
      rationale:
        'Breathable linen layering keeps you comfortable in Indian transit and air-conditioned offices while maintaining sharp shoulder structure.',
      colorStory: 'Sand Beige · Chalk White · Taupe',
      trialRoomNote: 'Ready in Trial Suite 04 · Natural daylight preset',
    },
  },
  {
    id: 'weekend-mens',
    label: 'Weekend Social',
    occasion: 'Coffee & Evening Outing',
    budgetCap: 'Under ₹1,800',
    fitProfile: 'Regular Tapered Fit · Size L',
    stylePreference: "Men's Smart Casual",
    recommendedOutfit: {
      title: 'Charcoal Mandarin Overshirt & Stone Chinos',
      pieces: [
        'Matte charcoal mandarin-collar linen-blend overshirt (₹899)',
        'Combed off-white inner crewneck tee (₹349)',
        'Stretch cotton tapered chinos in warm beige (₹549)',
      ],
      totalEstimate: '₹1,797',
      rationale:
        'High-contrast dark-over-light layering sharpens the torso silhouette and transitions effortlessly from afternoon errands to dinner.',
      colorStory: 'Charcoal Ink · Off-White · Warm Beige',
      trialRoomNote: 'Ready in Trial Suite 01 · Neutral studio lighting preset',
    },
  },
  {
    id: 'party-night',
    label: 'Evening Party',
    occasion: 'Cocktail / Birthday Gathering',
    budgetCap: 'Under ₹2,600',
    fitProfile: 'Draped Fluid Fit · Size M',
    stylePreference: 'Modern Party Wear',
    recommendedOutfit: {
      title: 'Obsidian Satin-Modal Co-ord & Gold Accent',
      pieces: [
        'Draped matte-black modal wrap top (₹1,099)',
        'High-waist fluid black palazzo trousers (₹999)',
        'Brushed-gold minimalist waist chain / belt accent (₹399)',
      ],
      totalEstimate: '₹2,497',
      rationale:
        'Monochrome black creates an elongated line, elevated by a single subtle gold accent for evening contrast on a practical budget.',
      colorStory: 'Obsidian Black · Brushed Gold',
      trialRoomNote: 'Ready in Trial Suite 03 · Evening ambient lighting preset',
    },
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    index: '01',
    title: 'Budget-Friendly Fashion',
    description:
      'Trend-aware ethnic, western, and daily essentials planned in accessible ₹499–₹2,999 price bands so personal styling is never gated behind luxury price tags.',
    contrastPoint: 'Honest everyday pricing without boutique markups',
  },
  {
    index: '02',
    title: 'AI-Powered Recommendations',
    description:
      'Our planned Smart Mirror concept analyzes occasion, silhouette balance, and budget constraints to narrow hundreds of garments down to outfits meant for you.',
    contrastPoint: 'Designed to eliminate decision fatigue on the shop floor',
  },
  {
    index: '03',
    title: 'Personalized Shopping',
    description:
      'Recommendations adapt to your comfort preferences, fabric needs for Indian weather, and preferred fit—rather than pushing generic seasonal mannequins.',
    contrastPoint: 'Curated around your proportions and occasion',
  },
  {
    index: '04',
    title: 'Comfortable Trial Rooms',
    description:
      'Separate, spacious Smart Trial Rooms with warm vanity lighting, soft linen privacy, and seating turn fitting from a cramped chore into a calm decision space.',
    contrastPoint: 'Private suites built for unhurried fitting',
  },
  {
    index: '05',
    title: 'A Modern Shopping Experience',
    description:
      'Combining the tactile trust of touching real fabrics in person with intelligent digital curation—bridging the gap between chaotic malls and impersonal online carts.',
    contrastPoint: 'Physical touch meets intelligent guidance',
  },
];
