export interface MenuCardItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  bgClass: string;
  menuTabId: string;
}

export interface MenuItem {
  name: string;
  description: string;
  priceLabel: string;
  tags: string[];
  isBestSeller?: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface StorySlide {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const STORY_SLIDES: StorySlide[] = [
  {
    id: 'story-1',
    index: '01',
    eyebrow: 'OUR STORY',
    title: 'Small Shop. Big Flavours.',
    description:
      'Born as a neighbourhood street-food corner in Gwalior, HACHI brings comfort food and Japanese-inspired warmth together.',
    image: '/images/shop-hachi.jpg',
    imageAlt: 'Warm evening atmosphere at the HACHI street-food shopfront',
  },
  {
    id: 'story-2',
    index: '02',
    eyebrow: 'MADE WITH LOVE',
    title: 'Freshly Prepared. Always Comforting.',
    description:
      'From steaming momos to flavourful ramen, every bite is made for good moments.',
    image: '/images/hero-momos.jpg',
    imageAlt: 'Freshly steamed momos in a natural bamboo steamer with chilli chutney',
  },
  {
    id: 'story-3',
    index: '03',
    eyebrow: 'OUR FOOD',
    title: 'A Little Something for Everyone.',
    description:
      'Discover momos, ramen, fries, maggi and sandwiches made to satisfy your cravings.',
    image: '/images/creamy-momos.jpg',
    imageAlt: 'Plump steamed momos drizzled with terracotta chilli and creamy herb sauces',
  },
  {
    id: 'story-4',
    index: '04',
    eyebrow: 'OUR PLACE',
    title: 'Good Food. Good Company.',
    description:
      'A cosy neighbourhood spot for friends, conversations and memorable food moments.',
    image: '/images/gallery-snacks.jpg',
    imageAlt: 'Sunlit table spread of momos, crispy snacks, and dipping chutneys',
  },
];

export const SHOP_INFO = {
  brand: 'HACHI',
  subBrand: 'HACHI By M&M’s',
  city: 'Gwalior, Madhya Pradesh',
  addressNote: 'Exact address to be updated',
  hours: 'Hours to be confirmed with shop',
  // Set verified 10-digit Indian WhatsApp number with country code (e.g. "9198XXXXXXXX") when confirmed
  verifiedWhatsAppNumber: '',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=HACHI+Gwalior+Madhya+Pradesh+India',
  instagramUrl: 'https://www.instagram.com/_hachi_25/',
  instagramHandle: '@_hachi_25',
};

export function buildWhatsAppHref(itemLabel?: string): string | null {
  if (!SHOP_INFO.verifiedWhatsAppNumber) return null;
  const text = itemLabel
    ? `Hi HACHI! I would like to order / inquire about: ${itemLabel}.`
    : 'Hi HACHI! I would like to check today’s menu and place an order.';
  return `https://wa.me/${SHOP_INFO.verifiedWhatsAppNumber}?text=${encodeURIComponent(text)}`;
}

export const MENU_CARDS: MenuCardItem[] = [
  {
    id: 'card-momos',
    title: 'Momos',
    subtitle: 'Veg · Soya · Paneer · Kurkure',
    image: '/images/hero-momos.jpg',
    imageAlt: 'Steamed momos in a bamboo steamer with fiery red chilli-garlic chutney',
    bgClass: 'bg-olive',
    menuTabId: 'momos',
  },
  {
    id: 'card-ramen',
    title: 'Ramen',
    subtitle: 'Veg · Ginger · Korean',
    image: '/images/special-momos.jpg',
    imageAlt: 'Pan-tossed chilli-garlic specialty bowl with toasted sesame and scallions',
    bgClass: 'bg-terracotta',
    menuTabId: 'ramen',
  },
  {
    id: 'card-fries',
    title: 'Fries',
    subtitle: 'Salted · Peri Peri · Cheesy',
    image: '/images/supporting/fries.jpg',
    imageAlt: 'Crispy peri peri and cheesy street fries',
    bgClass: 'bg-amber',
    menuTabId: 'fries',
  },
  {
    id: 'card-maggi',
    title: 'Maggi',
    subtitle: 'Veg · Cheese',
    image: '/images/supporting/maggi.jpg',
    imageAlt: 'Hot bowl of street-style veg and cheese Maggi',
    bgClass: 'bg-olive',
    menuTabId: 'maggi',
  },
  {
    id: 'card-sandwiches',
    title: 'Sandwiches',
    subtitle: 'Veg & More',
    image: '/images/supporting/sandwiches.jpg',
    imageAlt: 'Toasted veg and cheese corn sandwiches',
    bgClass: 'bg-terracotta',
    menuTabId: 'sandwiches',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'momos',
    label: 'Momos',
    subtitle: 'Half (5 pieces) & Full (8 pieces) — steamed fresh to order.',
    items: [
      {
        name: 'Veg Momos',
        description: 'Classic vegetable filling steamed hot and served with house sauces.',
        priceLabel: 'Half ₹30 · Full ₹50',
        tags: ['5 pc / 8 pc', 'Veg'],
      },
      {
        name: 'Soya Momos',
        description: 'Savoury spiced soya filling steamed in soft wrappers.',
        priceLabel: 'Half ₹40 · Full ₹60',
        tags: ['5 pc / 8 pc', 'Soya'],
      },
      {
        name: 'Paneer Momos',
        description: 'Soft seasoned paneer filling — a HACHI crowd favourite.',
        priceLabel: 'Half ₹50 · Full ₹70',
        tags: ['5 pc / 8 pc', 'Paneer'],
        isBestSeller: true,
      },
      {
        name: 'Kurkure Momos',
        description: 'Extra-crispy coated momos fried golden to order.',
        priceLabel: 'Half ₹50 · Full (Confirm)',
        tags: ['5 pc / 8 pc', 'Crispy'],
        isBestSeller: true,
      },
    ],
  },
  {
    id: 'ramen',
    label: 'Ramen',
    subtitle: 'Warm broth noodle bowls with fresh crunchy toppings.',
    items: [
      {
        name: 'Veg Ramen',
        description:
          'Rich savoury broth with noodles, sweet corn, capsicum, carrots, and spring onions.',
        priceLabel: 'Confirm at counter',
        tags: ['Veg', 'Noodle Bowl'],
        isBestSeller: true,
      },
      {
        name: 'Ginger Ramen',
        description: 'Aromatic ginger-infused ramen bowl served piping hot.',
        priceLabel: 'Confirm at counter',
        tags: ['Ginger', 'Warm Broth'],
      },
      {
        name: 'Korean Ramen',
        description: 'Bold, spicy Korean-style ramen bowl.',
        priceLabel: 'Confirm at counter',
        tags: ['Spicy', 'Korean Style'],
      },
      {
        name: 'Cheese Ramen',
        description: 'Creamy cheese-topped ramen bowl.',
        priceLabel: '₹100',
        tags: ['Cheesy', 'Noodle Bowl'],
      },
    ],
  },
  {
    id: 'fries',
    label: 'Fries',
    subtitle: 'Crispy golden fries tossed with your choice of seasoning or cheese.',
    items: [
      {
        name: 'Salted Fries',
        description: 'Classic crisp potato fries lightly seasoned with salt.',
        priceLabel: '₹40',
        tags: ['Classic'],
      },
      {
        name: 'Peri Peri Fries',
        description: 'Tossed in zesty, spiced peri peri seasoning.',
        priceLabel: '₹50',
        tags: ['Spiced'],
      },
      {
        name: 'Cheesy Fries',
        description: 'Warm fries finished with rich, creamy cheese drizzle.',
        priceLabel: '₹60',
        tags: ['Cheesy'],
        isBestSeller: true,
      },
    ],
  },
  {
    id: 'maggi',
    label: 'Maggi',
    subtitle: 'Hot, comforting street-style bowls made fresh.',
    items: [
      {
        name: 'Veg Maggi',
        description: 'Classic masala Maggi cooked with fresh vegetables.',
        priceLabel: '₹50',
        tags: ['Veg', 'Hot Bowl'],
      },
      {
        name: 'Cheese Maggi',
        description: 'Creamy, melted cheese folded into steaming masala Maggi.',
        priceLabel: '₹70',
        tags: ['Cheesy', 'Comfort'],
        isBestSeller: true,
      },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    subtitle: 'Freshly prepared toasted sandwiches.',
    items: [
      {
        name: 'Veg Sandwich',
        description: 'Freshly layered vegetable sandwich.',
        priceLabel: '₹40',
        tags: ['Veg'],
      },
      {
        name: 'Cheese Corn Sandwich',
        description: 'Sweet corn and melted cheese grilled to order.',
        priceLabel: '₹45',
        tags: ['Cheese & Corn'],
      },
      {
        name: 'Veg Cheese Corn Sandwich',
        description: 'Loaded with fresh vegetables, sweet corn, and cheese.',
        priceLabel: '₹50',
        tags: ['Veg', 'Cheese & Corn'],
      },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-shop',
    src: '/images/shop-hachi.jpg',
    alt: 'Warm evening atmosphere at the HACHI street-food counter',
    caption: 'Evening Counter & Atmosphere',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-creamy',
    src: '/images/creamy-momos.jpg',
    alt: 'Creamy spiced drizzled momos garnished with sesame and scallions',
    caption: 'Creamy Sauced Momos',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-tandoori',
    src: '/images/tandoori-momos.jpg',
    alt: 'Smoky charred tandoori momos with mint chutney',
    caption: 'Charred Tandoori Momos',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-fried',
    src: '/images/fried-momos.jpg',
    alt: 'Golden crispy fried momos with dual dipping sauces',
    caption: 'Crispy Golden Fried Momos',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-spread',
    src: '/images/gallery-snacks.jpg',
    alt: 'Sunlit street-food spread of momos, crispy rolls, and dips',
    caption: 'HACHI Table Spread',
    objectPosition: 'object-center',
  },
];
