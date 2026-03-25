export interface Product {
  id: string;
  name: string;
  nameTh: string;
  category: 'rugs' | 'posters' | 'accessories';
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  image: string;
  isNew?: boolean;
  isFeatured?: boolean;
  sizes?: string[];
}

export const products: Product[] = [
  {
    id: 'rug-001',
    name: 'CHILL VIBES Rug',
    nameTh: 'พรม CHILL VIBES ขาวดำ',
    category: 'rugs',
    price: 259,
    originalPrice: 459,
    rating: 4.9,
    reviews: 127,
    description: 'พรมทรงกลม ลาย CHILL VIBES ขาวดำ ขนนุ่มหนาแน่น กันลื่น',
    image: '/placeholder-chill-vibes.jpg',
    isFeatured: true,
    sizes: ['60cm', '80cm'],
  },
  {
    id: 'rug-002',
    name: '8 Ball Pool Rug',
    nameTh: 'พรมลูกบิลเลียดเลข 8',
    category: 'rugs',
    price: 289,
    originalPrice: 490,
    rating: 4.8,
    reviews: 94,
    description: 'พรมทรงกลม ลายลูกบิลเลียดเลข 8 สีดำขาว สไตล์ Stussy',
    image: '/placeholder-8ball.jpg',
    isFeatured: true,
    sizes: ['60cm', '80cm', '100cm'],
  },
  {
    id: 'rug-003',
    name: 'Sneaker Essentials Rug',
    nameTh: 'พรม Sneaker Essentials',
    category: 'rugs',
    price: 359,
    originalPrice: 590,
    rating: 4.9,
    reviews: 68,
    description: 'พรมสี่เหลี่ยม ลาย Sneaker Label ขาวดำ สำหรับสายสนีกเกอร์',
    image: '/placeholder-sneaker.jpg',
    isNew: true,
    sizes: ['60x90cm', '80x120cm'],
  },
  {
    id: 'rug-004',
    name: 'Geometric Runner Rug',
    nameTh: 'พรมยาวลายกราฟิก ขาวดำ',
    category: 'rugs',
    price: 329,
    originalPrice: 550,
    rating: 4.7,
    reviews: 53,
    description: 'พรมยาวข้างเตียง ลายเรขาคณิต ขาวดำ ขนนุ่ม กันลื่น',
    image: '/placeholder-geometric.jpg',
    sizes: ['40x120cm', '50x150cm'],
  },
  {
    id: 'poster-001',
    name: 'Consistency Motivational Poster',
    nameTh: 'โปสเตอร์ Consistency (Do it anyway)',
    category: 'posters',
    price: 129,
    rating: 4.9,
    reviews: 203,
    description: 'โปสเตอร์คำคม Consistency สีดำขาว พร้อมกรอบ',
    image: '/placeholder-consistency.jpg',
    isFeatured: true,
  },
  {
    id: 'poster-002',
    name: 'Stussy 8 Ball Art Set',
    nameTh: 'โปสเตอร์ Stussy Set 3 ใบ',
    category: 'posters',
    price: 249,
    originalPrice: 399,
    rating: 4.8,
    reviews: 156,
    description: 'เซ็ตโปสเตอร์ Stussy 3 ใบ ลูกเต๋า 8ball ไพ่ สีดำขาว',
    image: '/placeholder-stussy.jpg',
    isFeatured: true,
  },
  {
    id: 'poster-003',
    name: 'McLaren 765LT Poster',
    nameTh: 'โปสเตอร์ McLaren 765LT',
    category: 'posters',
    price: 169,
    rating: 4.7,
    reviews: 89,
    description: 'โปสเตอร์รถ McLaren 765LT สไตล์มินิมอล พื้นดำ',
    image: '/placeholder-mclaren.jpg',
    isNew: true,
  },
  {
    id: 'poster-004',
    name: 'Ace of Hearts Pair',
    nameTh: 'โปสเตอร์ไพ่ Ace คู่ ขาว-ดำ',
    category: 'posters',
    price: 199,
    rating: 4.8,
    reviews: 112,
    description: 'เซ็ตโปสเตอร์ไพ่ Ace of Hearts 2 ใบ ขาวดำ สวยคู่กัน',
    image: '/placeholder-ace.jpg',
  },
  {
    id: 'poster-005',
    name: 'B&W Collage Wall Kit',
    nameTh: 'ชุดรูปติดผนัง Collage ขาวดำ 50 ชิ้น',
    category: 'posters',
    price: 189,
    originalPrice: 350,
    rating: 4.6,
    reviews: 178,
    description: 'ชุดรูปติดผนังสไตล์ Collage ขาวดำ 50 ชิ้น aesthetic',
    image: '/placeholder-collage.jpg',
  },
  {
    id: 'acc-001',
    name: 'Katana Wall Mount Set',
    nameTh: 'ชุดดาบคาตานะติดผนัง',
    category: 'accessories',
    price: 490,
    originalPrice: 790,
    rating: 4.9,
    reviews: 45,
    description: 'ชุดดาบคาตานะ 2 เล่ม พร้อมที่แขวนติดผนัง สายอนิเมะ',
    image: '/placeholder-katana.jpg',
    isNew: true,
  },
  {
    id: 'acc-002',
    name: 'Checkerboard Throw Blanket',
    nameTh: 'ผ้าห่มลายตารางหมากรุก',
    category: 'accessories',
    price: 259,
    rating: 4.7,
    reviews: 67,
    description: 'ผ้าห่มขนนุ่ม ลายตารางหมากรุกขาวดำ สไตล์เกาหลี',
    image: '/placeholder-blanket.jpg',
  },
  {
    id: 'acc-003',
    name: 'LED Projector Clock',
    nameTh: 'นาฬิกาโปรเจคเตอร์ LED ฉายผนัง',
    category: 'accessories',
    price: 349,
    originalPrice: 590,
    rating: 4.8,
    reviews: 134,
    description: 'นาฬิกาโปรเจคเตอร์ ฉายเวลาบนผนัง เปลี่ยนสีได้ aesthetic สุดๆ',
    image: '/placeholder-projector.jpg',
    isFeatured: true,
  },
];

export type SortOption = 'popular' | 'price-low' | 'price-high' | 'newest' | 'rating';

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  sortBy: SortOption;
}

export const DEFAULT_FILTER_STATE: FilterState = {
  categories: [],
  priceRange: [0, 2000],
  sortBy: 'popular',
};

export function filterProducts(
  products: Product[],
  filters: FilterState
): Product[] {
  return products.filter((product) => {
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false;
    }
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
      return false;
    }
    return true;
  });
}

export function sortProducts(
  products: Product[],
  sortBy: SortOption
): Product[] {
  const sorted = [...products];
  switch (sortBy) {
    case 'popular':
      return sorted.sort((a, b) => b.reviews - a.reviews);
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'newest':
      return sorted.sort((a, b) => {
        if (a.isNew === b.isNew) return 0;
        return a.isNew ? -1 : 1;
      });
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}

export function getPriceRange(products: Product[]): [number, number] {
  if (products.length === 0) return [0, 0];
  const prices = products.map((p) => p.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export const CATEGORY_OPTIONS = [
  { value: 'rugs', label: 'พรม' },
  { value: 'posters', label: 'โปสเตอร์' },
  { value: 'accessories', label: 'ของตกแต่ง' },
];
