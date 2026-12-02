export type BlanketRoom = {
  id: string;
  name: string;
  tag: string;
  rate: string;
  size: string;
  guests: string;
  summary: string;
  img: string;
  perks: string[];
};

export type BrewItem = {
  id: number;
  title: string;
  notes: string;
  desc: string;
  price: string;
  img: string;
};

export const blanketRooms: BlanketRoom[] = [
  {
    id: 'nomad-studio',
    name: 'The Nomad Studio',
    tag: 'Solo & Remote Work',
    rate: '₱2,850',
    size: '28 sqm',
    guests: '1–2 Guests',
    summary:
      'Minimalist acoustic retreat with ergonomic oak desk, fast fiber Wi-Fi, and complimentary morning pour-over.',
    img: '/assets/room-1.png',
    perks: [
      'Ergonomic oak work desk & fiber Wi-Fi',
      'Queen orthopedic mattress with cotton percale',
      'Complimentary Coffee Lab brew voucher',
      'Rain shower with botanical bath amenities',
    ],
  },
  {
    id: 'courtyard-loft',
    name: 'The Courtyard Loft',
    tag: 'Boutique Signature',
    rate: '₱3,950',
    size: '42 sqm',
    guests: '2–3 Guests',
    summary:
      'Warm plaster walls, natural daylight lounge nook, and curated vinyl playback for unhurried Ilagan weekends.',
    img: '/assets/blanket/room-ai.png',
    perks: [
      'King bed + reading lounge banquette',
      'In-room Hario V60 pour-over kit',
      'Full access to ground-floor co-work lounge',
      'Complimentary plated breakfast for two',
    ],
  },
  {
    id: 'espresso-suite',
    name: 'The Roaster Suite',
    tag: 'Extended Stay',
    rate: '₱5,400',
    size: '58 sqm',
    guests: 'Up to 4 Guests',
    summary:
      'Corner sanctuary featuring separate living salon, artisan bar counter, and priority reservation at the Coffee Lab.',
    img: '/assets/blanket/lobby-ai.png',
    perks: [
      'Separate living lounge & dining bar',
      'Complimentary specialty tasting flight',
      'Reserved private meeting booth (2 hrs/day)',
      'Flexible 1:00 PM late checkout',
    ],
  },
];

export const signatureBrews: BrewItem[] = [
  {
    id: 1,
    title: 'The Signature Pour',
    notes: 'Jasmine · Dark Cacao',
    desc: 'Ethiopian single origin, hand-poured over crystal ice for bright floral aromatics and a velvety finish.',
    price: '₱220',
    img: '/assets/drink-1.png',
  },
  {
    id: 2,
    title: 'Burnt Copper Latte',
    notes: 'Oat Milk · House Cinnamon',
    desc: 'Double ristretto pulled over creamy oat milk with house-torched burnt cinnamon demerara syrup.',
    price: '₱180',
    img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Iced Velvet',
    notes: '18-Hr Cold Brew · Sea Salt',
    desc: 'Slow-steeped cold brew shaken with Madagascar vanilla sweet cream and a whisper of sea salt.',
    price: '₱190',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
];
