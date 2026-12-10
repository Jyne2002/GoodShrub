export const SINGLE_CAN_PRICE = 2.5;

export const products = [
  {
    id: 'green-tea', name: 'Green Tea', subtitle: 'Golden Triangle Selection', origin: 'Jiangxi Province, China',
    description: 'An exceptional Chunmee from China’s celebrated Green Tea Golden Triangle, shaped in the traditional style and grown at approximately 500 metres above sea level.',
    details: {
      story: [
        'Originating from the northeastern highlands of Jiangxi Province, within China’s celebrated Green Tea Golden Triangle, this exceptional Chunmee is cultivated at elevations of approximately 500 meters above sea level using prized small-leaf tea cultivars.',
        'Shaped in the traditional style, the leaves are slender, tightly rolled, and lustrous—gracefully arched like delicate eyebrows. In the cup, it reveals classic chestnut and soft soybean notes, delivering a fresh, rich, and mellow palate with a brisk clarity and a naturally sweet, lingering finish. The infusion glows with a vibrant, jade-green brilliance.',
        'Nurtured by the Golden Triangle’s distinctive micro-climate and abundant rainfall, this refined green tea expresses a gentle, rounded sweetness that is both elegant and approachable. Its balanced profile makes it ideal for pure enjoyment, while also offering exceptional versatility for refined blends and modern interpretations.',
        'Sustainably cultivated, this tea has been continuously Rainforest Alliance certified since 2008, reflecting a long-standing commitment to environmental stewardship and responsible farming.',
        'Origin: Jiangxi Province, China. Elevation: approximately 500 meters. Cultivar: small-leaf green tea. Certification: Rainforest Alliance, since 2008.',
      ],
      ingredients: ['Purified Water', 'Chinese Green Tea Leaves', 'Ascorbic Acid'],
      netContents: '12 fl oz (355 mL)',
      caffeine: 'Contains naturally occurring caffeine. The amount in mg per can is not provided.',
      nutritionHighlights: [
        { label: 'Calories', value: '0' },
        { label: 'Sugar', value: '0 g' },
        { label: 'Sweeteners', value: 'None' },
      ],
      brewing: ['Cold-brewed for one hour without heat. Enzyme-assisted extraction helps release flavour compounds at low temperatures for a smoother, less bitter cup.', 'Ascorbic acid (Vitamin C) is included to help preserve freshness.'],
      qualityHighlights: ['No sugar detected', 'No fat detected', 'Laboratory tested by SGS Lanka', 'Microbiological testing conducted'],
    },
    price: SINGLE_CAN_PRICE, color: '#d9e2c9',
  },
  {
    id: 'ceylon-black', name: 'Ceylon Black', subtitle: 'Estate Reserve Ceylon Black Tea', origin: 'Estate bordering the Sinharaja Rainforest, Sri Lanka',
    description: 'A single-origin, low-grown Estate Reserve Ceylon Black Tea from an award-winning estate bordering Sri Lanka’s ancient Sinharaja Rainforest.',
    details: {
      story: [
        'Harvested from a single, award-winning estate bordering Sri Lanka’s ancient Sinharaja Rainforest, this Estate Reserve Ceylon Black Tea represents the pinnacle of low-grown craftsmanship.',
        'Cultivated in the southern lowlands and nurtured by oxygen-rich rainforest air, fertile valley soils, and pristine river waters, each leaf is carefully hand-plucked and crafted in limited quantities. The unique rainforest terroir imparts exceptional depth, elegance, and a naturally refined character to the cup.',
        'This is a tea shaped by place, patience, and provenance—created where untouched nature and artisanal mastery converge. An exquisite expression of Sri Lanka’s most treasured tea-growing heritage, reserved for the true connoisseur.',
        'Ingredients: 100% Organic, Single Origin Low-Grown Ceylon Black Tea. Origin: Estate bordering the Sinharaja Rainforest, Sri Lanka. Craft: Handcrafted in limited batches.',
      ],
      ingredients: ['100% Organic, Single Origin Low-Grown Ceylon Black Tea'],
      netContents: '12 fl oz (355 mL)',
      caffeine: 'Contains naturally occurring caffeine. The amount in mg per can is not provided.',
      nutritionHighlights: [
        { label: 'Calories', value: '0' },
        { label: 'Sugar', value: '0 g' },
        { label: 'Sweeteners', value: 'None' },
      ],
      brewing: ['Cold-brewed for one hour without heat. Enzyme-assisted extraction helps release flavour compounds at low temperatures for a smoother, less bitter cup.', 'Ascorbic acid (Vitamin C) is included to help preserve freshness.'],
      qualityHighlights: ['No sugar detected', 'No fat detected', 'Laboratory tested by SGS Lanka', 'Microbiological testing conducted'],
    },
    price: SINGLE_CAN_PRICE, color: '#ead8c7',
  },
  {
    id: 'da-hong-pao', name: 'Da Hong Pao', subtitle: 'Wuyi Rock Oolong', origin: 'Wuyi Mountains, Fujian Province, China',
    description: 'A legendary, heavily oxidized Wuyi rock oolong from the mist-shrouded cliffs of China’s Wuyi Mountains, with a profound, full-bodied character.',
    details: {
      story: [
        'Known as Da Hong Pao, or “Big Red Robe,” this legendary oolong originates from the mist-shrouded cliffs of China’s Wuyi Mountains—one of the most revered tea terroirs in the world.',
        'Crafted in the traditional Wuyi style and heavily oxidized, Da Hong Pao offers a profound, full-bodied character with remarkable depth and evolving layers of aroma and taste. First produced over 400 years ago, the original mother bushes grow directly from the rocky mountain faces, overlooking dramatic waterscapes and lush vegetation—an environment that gives rise to its distinctive “rock rhyme” (Yan Yun).',
        'Celebrated as the most prestigious and rare of all Wuyi oolongs, Da Hong Pao has long been reserved for emperors, dignitaries, and ceremonial occasions. Compared to other oolongs, it is more vibrant and energizing, with a complexity and lingering elegance that far surpasses the ordinary.',
        'This is not merely a tea, but a living heritage—an expression of mastery, history, and place.',
        'Ingredients: 100% Da Hong Pao Oolong Tea. Origin: Wuyi Mountains, Fujian Province, China. Style: Traditional, heavily oxidized rock oolong. Craft: Artisan produced in limited quantities.',
      ],
      ingredients: ['100% Da Hong Pao Oolong Tea'],
      netContents: '12 fl oz (355 mL)',
      caffeine: 'Contains naturally occurring caffeine. The amount in mg per can is not provided.',
      nutritionHighlights: [
        { label: 'Calories', value: '0' },
        { label: 'Sugar', value: '0 g' },
        { label: 'Sweeteners', value: 'None' },
      ],
      brewing: ['Cold-brewed for one hour without heat. Enzyme-assisted extraction helps release flavour compounds at low temperatures for a smoother, less bitter cup.', 'Ascorbic acid (Vitamin C) is included to help preserve freshness.'],
      qualityHighlights: ['No sugar detected', 'No fat detected', 'Laboratory tested by SGS Lanka', 'Microbiological testing conducted'],
    },
    price: SINGLE_CAN_PRICE, color: '#e9dfc9',
  },
  {
    id: 'assortment-pack', name: 'Assortment Pack', subtitle: 'Two cans each of our three teas', subtitlePrefix: '6 cans -', origin: 'A mix of all three teas',
    description: 'A six-can assortment pack with two cans each of Green Tea, Ceylon Black and Da Hong Pao.',
    assortment: [
      { id: 'green-tea', quantity: 2 },
      { id: 'ceylon-black', quantity: 2 },
      { id: 'da-hong-pao', quantity: 2 },
    ],
    price: 14, color: '#e4eadf',
  },
];

export const whatsappNumber = '13648886830';
export const CART_STORAGE_KEY = 'goodshrub-cart';
export const LEGACY_CART_STORAGE_KEY = 'goodshrub-cart-packs';
export const CART_UPDATED_EVENT = 'goodshrub-cart-updated';
export const CART_OPEN_EVENT = 'goodshrub-cart-open';
export const singleCanCartKey = (productId) => `${productId}:single`;
export const cartQuantity = (cart, key) => {
  const quantity = Number(cart?.[key]);
  return Number.isFinite(quantity) ? Math.max(0, Math.trunc(quantity)) : 0;
};
const parseCart = (serialized) => {
  const cart = JSON.parse(serialized);
  if (!cart || typeof cart !== 'object' || Array.isArray(cart)) {
    throw new TypeError('The saved cart is not a valid item list.');
  }
  return cart;
};
export const loadCart = () => {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  if (savedCart !== null) return parseCart(savedCart);

  const legacyCart = localStorage.getItem(LEGACY_CART_STORAGE_KEY);
  if (legacyCart === null) return {};

  const previousCart = parseCart(legacyCart);
  const migratedCart = {};
  for (const product of products) {
    const quantity = product.assortment
      ? cartQuantity(previousCart, product.id)
      : cartQuantity(previousCart, product.id) * 6 + cartQuantity(previousCart, singleCanCartKey(product.id));
    if (quantity > 0) migratedCart[product.id] = quantity;
  }
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(migratedCart));
  return migratedCart;
};
export const formatPrice = (price) => `US$${new Intl.NumberFormat('en-US', {
  minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  maximumFractionDigits: 2,
}).format(price)}`;
export const whatsappLink = (message = '') => `https://wa.me/${whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
