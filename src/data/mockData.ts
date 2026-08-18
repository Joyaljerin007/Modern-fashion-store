import { Product, Order, UserProfile, AdminAnalytics, Review } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Atelier Double-Breasted Cashmere Coat',
    slug: 'atelier-double-breasted-cashmere-coat',
    brand: 'AURA Atelier',
    category: 'outerwear',
    subcategory: 'Overcoats',
    basePrice: 480,
    originalPrice: 620,
    discountPercentage: 22,
    rating: 4.9,
    reviewCount: 48,
    isNewArrival: true,
    isTrending: true,
    isFeatured: true,
    seasonalCollection: 'Winter / Spring 2026 Archive',
    description: 'Expertly tailored in northern Italy from pure double-faced Mongolian cashmere. Features structured pagoda shoulders, peaked lapels, and horn-engraved buttons.',
    materials: ['95% Mongolian Cashmere', '5% Mulberry Silk', 'Cupro Bemberg Lining'],
    careInstructions: ['Specialist dry clean only', 'Store on broad cedar hanger', 'Steam gently from reverse'],
    features: ['Double-breasted closure', 'Internal passport welt pocket', 'Hand-stitched pick detailing', 'Water-repellent finish'],
    fitType: 'Regular Fit',
    modelInfo: {
      height: "5'10\" (178cm)",
      wearingSize: 'S',
    },
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Camel Tan', hex: '#C19A6B' },
      { name: 'Onyx Noir', hex: '#18181A' },
      { name: 'Oatmeal Melange', hex: '#DCD4C6' }
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-01-c-xs', sku: 'AUR-COAT-CAM-XS', colorName: 'Camel Tan', colorHex: '#C19A6B', size: 'XS', stockQuantity: 4 },
      { id: 'v-01-c-s', sku: 'AUR-COAT-CAM-S', colorName: 'Camel Tan', colorHex: '#C19A6B', size: 'S', stockQuantity: 8 },
      { id: 'v-01-c-m', sku: 'AUR-COAT-CAM-M', colorName: 'Camel Tan', colorHex: '#C19A6B', size: 'M', stockQuantity: 12 },
      { id: 'v-01-c-l', sku: 'AUR-COAT-CAM-L', colorName: 'Camel Tan', colorHex: '#C19A6B', size: 'L', stockQuantity: 5 },
      { id: 'v-01-c-xl', sku: 'AUR-COAT-CAM-XL', colorName: 'Camel Tan', colorHex: '#C19A6B', size: 'XL', stockQuantity: 2 },
      { id: 'v-01-b-s', sku: 'AUR-COAT-BLK-S', colorName: 'Onyx Noir', colorHex: '#18181A', size: 'S', stockQuantity: 6 },
      { id: 'v-01-b-m', sku: 'AUR-COAT-BLK-M', colorName: 'Onyx Noir', colorHex: '#18181A', size: 'M', stockQuantity: 9 },
      { id: 'v-01-b-l', sku: 'AUR-COAT-BLK-L', colorName: 'Onyx Noir', colorHex: '#18181A', size: 'L', stockQuantity: 3 }
    ]
  },
  {
    id: 'prod-02',
    name: 'Draped Mulberry Silk Evening Gown',
    slug: 'draped-mulberry-silk-evening-gown',
    brand: 'Maison Noir',
    category: 'women',
    subcategory: 'Dresses',
    basePrice: 340,
    originalPrice: 340,
    rating: 4.8,
    reviewCount: 32,
    isNewArrival: true,
    isTrending: true,
    isFeatured: true,
    seasonalCollection: 'Spring Gala Edit',
    description: 'An ethereal bias-cut column silhouette cut from heavyweight 22-momme pure mulberry silk. Fluid drape with asymmetrical neckline and subtle back slit.',
    materials: ['100% Grade 6A Mulberry Silk', 'Hand-rolled hem'],
    careInstructions: ['Dry clean or delicate silk wash', 'Iron on low setting under protective cloth'],
    features: ['Bias-cut drape for contoured movement', 'Concealed side seam zipper', 'Soft internal bra construction'],
    fitType: 'Slim Fit',
    modelInfo: {
      height: "5'11\" (180cm)",
      wearingSize: 'S',
    },
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Champagne Luster', hex: '#E8DCC4' },
      { name: 'Emerald Forest', hex: '#1C3A27' },
      { name: 'Midnight Navy', hex: '#141E28' }
    ],
    availableSizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-02-ch-xs', sku: 'MN-GOWN-CH-XS', colorName: 'Champagne Luster', colorHex: '#E8DCC4', size: 'XS', stockQuantity: 3 },
      { id: 'v-02-ch-s', sku: 'MN-GOWN-CH-S', colorName: 'Champagne Luster', colorHex: '#E8DCC4', size: 'S', stockQuantity: 7 },
      { id: 'v-02-ch-m', sku: 'MN-GOWN-CH-M', colorName: 'Champagne Luster', colorHex: '#E8DCC4', size: 'M', stockQuantity: 6 },
      { id: 'v-02-em-s', sku: 'MN-GOWN-EM-S', colorName: 'Emerald Forest', colorHex: '#1C3A27', size: 'S', stockQuantity: 4 },
      { id: 'v-02-em-m', sku: 'MN-GOWN-EM-M', colorName: 'Emerald Forest', colorHex: '#1C3A27', size: 'M', stockQuantity: 5 }
    ]
  },
  {
    id: 'prod-03',
    name: 'Architectural Pleated Poplin Shirt',
    slug: 'architectural-pleated-poplin-shirt',
    brand: 'Celine Minimal',
    category: 'men',
    subcategory: 'Shirts',
    basePrice: 195,
    originalPrice: 220,
    discountPercentage: 11,
    rating: 4.7,
    reviewCount: 29,
    isNewArrival: false,
    isTrending: true,
    isFeatured: true,
    description: 'Crisp Japanese long-staple cotton poplin engineered with subtle knife pleats along the back yoke and curved drop hem. Mother of pearl buttons.',
    materials: ['100% Giza Cotton Poplin (120/2 yarn)'],
    careInstructions: ['Machine wash cold delicate', 'Warm iron while slightly damp'],
    features: ['Architectural rear yoke pleats', 'Mother of pearl shank buttons', 'Reinforced collar stays'],
    fitType: 'Regular Fit',
    modelInfo: {
      height: "6'2\" (188cm)",
      wearingSize: 'M',
    },
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1620012253295-c15c429fcc7d?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Crisp Alabaster', hex: '#F9F8F6' },
      { name: 'Sky Azure', hex: '#B8CADA' },
      { name: 'Charcoal Shadow', hex: '#333338' }
    ],
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { id: 'v-03-w-s', sku: 'CM-SHIRT-WHT-S', colorName: 'Crisp Alabaster', colorHex: '#F9F8F6', size: 'S', stockQuantity: 10 },
      { id: 'v-03-w-m', sku: 'CM-SHIRT-WHT-M', colorName: 'Crisp Alabaster', colorHex: '#F9F8F6', size: 'M', stockQuantity: 15 },
      { id: 'v-03-w-l', sku: 'CM-SHIRT-WHT-L', colorName: 'Crisp Alabaster', colorHex: '#F9F8F6', size: 'L', stockQuantity: 12 },
      { id: 'v-03-w-xl', sku: 'CM-SHIRT-WHT-XL', colorName: 'Crisp Alabaster', colorHex: '#F9F8F6', size: 'XL', stockQuantity: 4 }
    ]
  },
  {
    id: 'prod-04',
    name: 'Sculptural Saddle Calfskin Crossbody',
    slug: 'sculptural-saddle-calfskin-crossbody',
    brand: 'AURA Atelier',
    category: 'accessories',
    subcategory: 'Bags',
    basePrice: 520,
    rating: 4.9,
    reviewCount: 64,
    isNewArrival: false,
    isTrending: true,
    isFeatured: true,
    description: 'Hand-molded full-grain Tuscan calfskin with brushed gold hardware. Designed to transition seamlessly from day shoulder bag to refined evening clutch.',
    materials: ['100% Full-grain Tuscan Calf Leather', 'Suede Microfiber Lining', '24k Gold-plated Brass Hardware'],
    careInstructions: ['Condition with neutral leather balm every 6 months', 'Avoid direct downpours'],
    features: ['Magnetic clasp closure', 'Detachable adjustable shoulder strap', 'Three dedicated card compartments'],
    fitType: 'Regular Fit',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Cognac Saddle', hex: '#8B4513' },
      { name: 'Pitch Black', hex: '#111111' },
      { name: 'Olive Drab', hex: '#4A533E' }
    ],
    availableSizes: ['One Size'],
    variants: [
      { id: 'v-04-cg-os', sku: 'AUR-BAG-COG-OS', colorName: 'Cognac Saddle', colorHex: '#8B4513', size: 'One Size', stockQuantity: 8 },
      { id: 'v-04-bl-os', sku: 'AUR-BAG-BLK-OS', colorName: 'Pitch Black', colorHex: '#111111', size: 'One Size', stockQuantity: 11 },
      { id: 'v-04-ol-os', sku: 'AUR-BAG-OLV-OS', colorName: 'Olive Drab', colorHex: '#4A533E', size: 'One Size', stockQuantity: 3 }
    ]
  },
  {
    id: 'prod-05',
    name: 'Tailored Wide-Leg Virgin Wool Trousers',
    slug: 'tailored-wide-leg-virgin-wool-trousers',
    brand: 'Nova Wool',
    category: 'women',
    subcategory: 'Pants',
    basePrice: 260,
    originalPrice: 290,
    discountPercentage: 10,
    rating: 4.8,
    reviewCount: 41,
    isNewArrival: true,
    isTrending: false,
    isFeatured: true,
    description: 'High-waisted pleated trousers with a fluid wide-leg fall. Spun from breathable super 120s virgin wool with natural temperature regulation.',
    materials: ['98% Super 120s Virgin Wool', '2% Elastane for ease'],
    careInstructions: ['Dry clean only', 'Press with damp cloth'],
    features: ['Deep front double pleats', 'Internal waistband curtain', 'Hidden coin pocket'],
    fitType: 'Relaxed Fit',
    modelInfo: {
      height: "5'9\" (175cm)",
      wearingSize: 'S',
    },
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Warm Charcoal', hex: '#3E3E42' },
      { name: 'Sandstone Ivory', hex: '#ECE6DA' },
      { name: 'Espresso Bean', hex: '#2E1F1A' }
    ],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-05-ch-xs', sku: 'NV-TRS-CHR-XS', colorName: 'Warm Charcoal', colorHex: '#3E3E42', size: 'XS', stockQuantity: 5 },
      { id: 'v-05-ch-s', sku: 'NV-TRS-CHR-S', colorName: 'Warm Charcoal', colorHex: '#3E3E42', size: 'S', stockQuantity: 9 },
      { id: 'v-05-ch-m', sku: 'NV-TRS-CHR-M', colorName: 'Warm Charcoal', colorHex: '#3E3E42', size: 'M', stockQuantity: 14 },
      { id: 'v-05-iv-s', sku: 'NV-TRS-IVR-S', colorName: 'Sandstone Ivory', colorHex: '#ECE6DA', size: 'S', stockQuantity: 4 }
    ]
  },
  {
    id: 'prod-06',
    name: 'Minimalist Chelsea Boot in Burnished Leather',
    slug: 'minimalist-chelsea-boot-burnished-leather',
    brand: 'Silk & Stone',
    category: 'footwear',
    subcategory: 'Boots',
    basePrice: 380,
    rating: 4.9,
    reviewCount: 53,
    isNewArrival: false,
    isTrending: true,
    isFeatured: true,
    description: 'Constructed using traditional Goodyear welt methodology. Features custom beveled storm welts, elasticated side panels, and stacked leather heel.',
    materials: ['French Calfskin Crust Upper', 'Full Leather Outsole & Stacked Heel', 'Cork Insole Filler'],
    careInstructions: ['Wipe clean with soft brush', 'Polish with carnauba shoe cream'],
    features: ['Goodyear Welted construction (resolable)', 'Reinforced grosgrain pull tabs', 'Memory foam comfort bed'],
    fitType: 'Regular Fit',
    images: [
      'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Dark Mahogany', hex: '#4A2A20' },
      { name: 'Matte Obsidian', hex: '#161616' }
    ],
    availableSizes: ['39', '40', '41', '42', '43', '44', '45'],
    variants: [
      { id: 'v-06-m-41', sku: 'SS-BOOT-MAH-41', colorName: 'Dark Mahogany', colorHex: '#4A2A20', size: '41', stockQuantity: 4 },
      { id: 'v-06-m-42', sku: 'SS-BOOT-MAH-42', colorName: 'Dark Mahogany', colorHex: '#4A2A20', size: '42', stockQuantity: 8 },
      { id: 'v-06-m-43', sku: 'SS-BOOT-MAH-43', colorName: 'Dark Mahogany', colorHex: '#4A2A20', size: '43', stockQuantity: 7 },
      { id: 'v-06-b-42', sku: 'SS-BOOT-BLK-42', colorName: 'Matte Obsidian', colorHex: '#161616', size: '42', stockQuantity: 5 }
    ]
  },
  {
    id: 'prod-07',
    name: 'Chunky Ribbed Alpaca Blend Turtleneck',
    slug: 'chunky-ribbed-alpaca-blend-turtleneck',
    brand: 'Nova Wool',
    category: 'men',
    subcategory: 'Knitwear',
    basePrice: 220,
    originalPrice: 275,
    discountPercentage: 20,
    rating: 4.7,
    reviewCount: 38,
    isNewArrival: true,
    isTrending: false,
    isFeatured: false,
    seasonalCollection: 'Alpine Winter 2026',
    description: 'An indulgent 5-gauge fisherman rib knit combining Peruvian baby alpaca and extra-fine Merino wool for cloud-like softness and substantial insulation.',
    materials: ['60% Baby Alpaca', '30% Extra-fine Merino Wool', '10% Recycled Polyamide'],
    careInstructions: ['Hand wash cold flat dry', 'Do not hang, store folded with lavender sachets'],
    features: ['Substantial double-folded collar', 'Raglan sleeve construction', 'Seamless whole-garment knitting'],
    fitType: 'Oversized Fit',
    modelInfo: {
      height: "6'1\" (185cm)",
      wearingSize: 'L',
    },
    images: [
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Oatmeal Heather', hex: '#D8CFBC' },
      { name: 'Sage Moss', hex: '#657766' },
      { name: 'Deep Indigo', hex: '#1E293B' }
    ],
    availableSizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { id: 'v-07-o-s', sku: 'NV-KNIT-OAT-S', colorName: 'Oatmeal Heather', colorHex: '#D8CFBC', size: 'S', stockQuantity: 6 },
      { id: 'v-07-o-m', sku: 'NV-KNIT-OAT-M', colorName: 'Oatmeal Heather', colorHex: '#D8CFBC', size: 'M', stockQuantity: 11 },
      { id: 'v-07-o-l', sku: 'NV-KNIT-OAT-L', colorName: 'Oatmeal Heather', colorHex: '#D8CFBC', size: 'L', stockQuantity: 8 },
      { id: 'v-07-s-m', sku: 'NV-KNIT-SAG-M', colorName: 'Sage Moss', colorHex: '#657766', size: 'M', stockQuantity: 4 }
    ]
  },
  {
    id: 'prod-08',
    name: 'Structured Linen Trench with Horn Buckles',
    slug: 'structured-linen-trench-horn-buckles',
    brand: 'AURA Atelier',
    category: 'outerwear',
    subcategory: 'Trench Coats',
    basePrice: 440,
    rating: 4.8,
    reviewCount: 22,
    isNewArrival: true,
    isTrending: true,
    isFeatured: true,
    seasonalCollection: 'Spring Transition',
    description: 'Substantial 380gsm Belgian flax linen washed for a relaxed yet sculptured drape. Finished with gun flaps, storm shield, and hand-carved water buffalo horn buckles.',
    materials: ['100% Certified Belgian Flax Linen', 'Organic Cotton Half-Lining'],
    careInstructions: ['Dry clean or wash cold and air dry', 'Embrace natural linen creases'],
    features: ['Belted waist with leather-backed D-rings', 'Deep storm storm flap', 'Dual vented storm back'],
    fitType: 'Relaxed Fit',
    modelInfo: {
      height: "5'10\" (178cm)",
      wearingSize: 'M',
    },
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: 'Natural Ecru', hex: '#EAE5D9' },
      { name: 'Olive Khaki', hex: '#585C4B' }
    ],
    availableSizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { id: 'v-08-e-s', sku: 'AUR-TRN-ECR-S', colorName: 'Natural Ecru', colorHex: '#EAE5D9', size: 'S', stockQuantity: 5 },
      { id: 'v-08-e-m', sku: 'AUR-TRN-ECR-M', colorName: 'Natural Ecru', colorHex: '#EAE5D9', size: 'M', stockQuantity: 7 },
      { id: 'v-08-e-l', sku: 'AUR-TRN-ECR-L', colorName: 'Natural Ecru', colorHex: '#EAE5D9', size: 'L', stockQuantity: 3 }
    ]
  },
  {
    id: 'prod-09',
    name: 'Minimalist 18K Vermeil Sculptural Bangle',
    slug: 'minimalist-18k-vermeil-sculptural-bangle',
    brand: 'Silk & Stone',
    category: 'accessories',
    subcategory: 'Jewelry',
    basePrice: 165,
    originalPrice: 190,
    discountPercentage: 13,
    rating: 4.9,
    reviewCount: 57,
    isNewArrival: false,
    isTrending: false,
    isFeatured: false,
    description: 'An organic mobius twist crafted in solid 925 sterling silver with a thick 2.5 micron plating of 18k yellow gold. Smooth mirror finish.',
    materials: ['Recycled 925 Sterling Silver', '18K Yellow Gold Vermeil (2.5 Micron)'],
    careInstructions: ['Store in anti-tarnish pouch', 'Remove prior to swimming or showering'],
    features: ['Hinged spring clasp with safety lock', 'Hypoallergenic & nickel-free', 'Laser engraved hallmark'],
    fitType: 'Regular Fit',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80'
    ],
    availableColors: [
      { name: '18K Gold', hex: '#D4AF37' },
      { name: 'Polished Silver', hex: '#E5E4E2' }
    ],
    availableSizes: ['Small (15cm)', 'Medium (17cm)', 'Large (19cm)'],
    variants: [
      { id: 'v-09-g-s', sku: 'SS-BNG-GLD-S', colorName: '18K Gold', colorHex: '#D4AF37', size: 'Small (15cm)', stockQuantity: 9 },
      { id: 'v-09-g-m', sku: 'SS-BNG-GLD-M', colorName: '18K Gold', colorHex: '#D4AF37', size: 'Medium (17cm)', stockQuantity: 15 },
      { id: 'v-09-g-l', sku: 'SS-BNG-GLD-L', colorName: '18K Gold', colorHex: '#D4AF37', size: 'Large (19cm)', stockQuantity: 4 }
    ]
  }
];

export const INITIAL_REVIEWS: Record<string, Review[]> = {
  'prod-01': [
    {
      id: 'rev-101',
      userId: 'u-55',
      userName: 'Claire Laurent',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      title: 'Incredible craftsmanship and warmth',
      comment: 'The cashmere is astonishingly soft and has substantial weight. The camel color is exact to the imagery. Fits impeccably over blazers.',
      fitRating: 'True to Size',
      verifiedPurchase: true,
      createdAt: '2026-02-10T14:22:00Z',
      helpfulCount: 14,
      sizePurchased: 'S',
      colorPurchased: 'Camel Tan'
    },
    {
      id: 'rev-102',
      userId: 'u-62',
      userName: 'Marcus Vance',
      rating: 5,
      title: 'Worth every penny for the quality',
      comment: 'The double-breasted cut holds structure beautifully. I recommend taking your normal size if wearing standard knitwear underneath.',
      fitRating: 'True to Size',
      verifiedPurchase: true,
      createdAt: '2026-01-28T09:15:00Z',
      helpfulCount: 9,
      sizePurchased: 'M',
      colorPurchased: 'Onyx Noir'
    }
  ],
  'prod-02': [
    {
      id: 'rev-201',
      userId: 'u-88',
      userName: 'Elena Rostova',
      userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      title: 'Pure liquid silk',
      comment: 'Wore this to a winter charity gala. The drape is breathtaking and flatters curves effortlessly. Received endless compliments!',
      fitRating: 'True to Size',
      verifiedPurchase: true,
      createdAt: '2026-02-14T20:30:00Z',
      helpfulCount: 21,
      sizePurchased: 'S',
      colorPurchased: 'Champagne Luster'
    }
  ]
};

export const INITIAL_USER: UserProfile = {
  id: 'usr-001',
  email: 'jane.doe@aura.com',
  name: 'Jane Doe',
  role: 'ROLE_CUSTOMER',
  phone: '+1 (555) 234-5678',
  addresses: [
    {
      id: 'addr-01',
      fullName: 'Jane Doe',
      street: '742 Evergreen Terrace, Apt 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'United States',
      phone: '+1 (555) 234-5678',
      isDefault: true
    }
  ],
  savedMeasurements: {
    heightCm: 172,
    weightKg: 58,
    chestCm: 88,
    waistCm: 68,
    hipsCm: 94,
    preferredFit: 'regular'
  }
};

export const ADMIN_USER: UserProfile = {
  id: 'usr-admin-99',
  email: 'admin@aura.com',
  name: 'Alexander Cross (Lead Admin)',
  role: 'ROLE_ADMIN',
  phone: '+1 (555) 999-0000',
  addresses: []
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-9042',
    orderNumber: 'AUR-2026-9042',
    userId: 'usr-001',
    userEmail: 'jane.doe@aura.com',
    customerName: 'Jane Doe',
    items: [
      {
        productId: 'prod-01',
        productName: 'Atelier Double-Breasted Cashmere Coat',
        brand: 'AURA Atelier',
        image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        variantId: 'v-01-c-s',
        color: 'Camel Tan',
        size: 'S',
        unitPrice: 480,
        quantity: 1,
        totalPrice: 480
      },
      {
        productId: 'prod-04',
        productName: 'Sculptural Saddle Calfskin Crossbody',
        brand: 'AURA Atelier',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
        variantId: 'v-04-cg-os',
        color: 'Cognac Saddle',
        size: 'One Size',
        unitPrice: 520,
        quantity: 1,
        totalPrice: 520
      }
    ],
    shippingAddress: {
      id: 'addr-01',
      fullName: 'Jane Doe',
      street: '742 Evergreen Terrace, Apt 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'United States',
      phone: '+1 (555) 234-5678'
    },
    shippingMethod: 'EXPRESS',
    shippingCost: 25,
    taxAmount: 80,
    discountAmount: 100,
    subtotal: 1000,
    totalAmount: 1005,
    status: 'SHIPPED',
    paymentMethod: 'CREDIT_CARD',
    paymentStatus: 'PAID',
    trackingNumber: '1Z9999999999999999',
    carrier: 'DHL Express Luxury Freight',
    estimatedDelivery: 'Tomorrow by 5:00 PM',
    createdAt: '2026-08-16T10:14:00Z',
    timeline: [
      {
        status: 'CONFIRMED',
        title: 'Order Placed & Verified',
        description: 'Payment authorized and receipt emailed',
        timestamp: 'Aug 16, 2026 10:14 AM',
        completed: true
      },
      {
        status: 'PROCESSING',
        title: 'Atelier Inspection & Packaging',
        description: 'Quality inspected and wrapped in custom garment box',
        timestamp: 'Aug 16, 2026 02:40 PM',
        completed: true
      },
      {
        status: 'SHIPPED',
        title: 'Dispatched with Courier',
        description: 'In transit via DHL Express Air (Origin: Milan Atelier Hub)',
        timestamp: 'Aug 17, 2026 08:30 AM',
        completed: true
      },
      {
        status: 'OUT_FOR_DELIVERY',
        title: 'Out for Delivery',
        description: 'Assigned to courier van in Manhattan Distribution Center',
        timestamp: 'Estimated Aug 19, 2026',
        completed: false
      },
      {
        status: 'DELIVERED',
        title: 'Delivered to Doorstep',
        description: 'Signature confirmation required upon delivery',
        timestamp: 'Pending Delivery',
        completed: false
      }
    ]
  }
];

export const INITIAL_ANALYTICS: AdminAnalytics = {
  totalRevenue: 184520,
  revenueGrowthMonth: 18.4,
  totalOrders: 428,
  ordersGrowthMonth: 12.6,
  averageOrderValue: 431.12,
  returnRate: 2.1,
  registeredUsersCount: 1280,
  activeCustomers: 1280,
  dailySales: [
    { date: 'Mon', revenue: 22400, orders: 48 },
    { date: 'Tue', revenue: 28900, orders: 62 },
    { date: 'Wed', revenue: 31200, orders: 70 },
    { date: 'Thu', revenue: 26800, orders: 58 },
    { date: 'Fri', revenue: 39400, orders: 88 },
    { date: 'Sat', revenue: 44100, orders: 96 },
    { date: 'Sun', revenue: 36200, orders: 78 }
  ],
  salesByCategory: [
    { category: 'Outerwear', revenue: 74200, unitsSold: 124 },
    { category: 'Women Dresses', revenue: 48100, unitsSold: 108 },
    { category: 'Accessories & Bags', revenue: 32600, unitsSold: 86 },
    { category: 'Footwear', revenue: 18400, unitsSold: 64 },
    { category: 'Men Tailoring', revenue: 11220, unitsSold: 46 }
  ],
  categorySales: [
    { category: 'Outerwear', sales: 74200, percentage: 40.2 },
    { category: 'Women Dresses', sales: 48100, percentage: 26.1 },
    { category: 'Accessories & Bags', sales: 32600, percentage: 17.7 },
    { category: 'Footwear', sales: 18400, percentage: 10.0 },
    { category: 'Men Tailoring', sales: 11220, percentage: 6.0 }
  ],
  topSellingProducts: [
    {
      id: 'prod-01',
      productId: 'prod-01',
      name: 'Atelier Double-Breasted Cashmere Coat',
      productName: 'Atelier Double-Breasted Cashmere Coat',
      category: 'Outerwear',
      unitsSold: 94,
      revenue: 45120,
      stockRemaining: 49,
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'prod-04',
      productId: 'prod-04',
      name: 'Sculptural Saddle Calfskin Crossbody',
      productName: 'Sculptural Saddle Calfskin Crossbody',
      category: 'Accessories',
      unitsSold: 68,
      revenue: 35360,
      stockRemaining: 22,
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'prod-02',
      productId: 'prod-02',
      name: 'Draped Mulberry Silk Evening Gown',
      productName: 'Draped Mulberry Silk Evening Gown',
      category: 'Women',
      unitsSold: 56,
      revenue: 19040,
      stockRemaining: 25,
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400&q=80'
    }
  ],
  lowStockAlerts: [
    {
      productId: 'prod-01',
      productName: 'Atelier Cashmere Coat',
      variantId: 'v-01-c-xl',
      size: 'XL',
      color: 'Camel Tan',
      stock: 2,
      threshold: 5
    },
    {
      productId: 'prod-04',
      productName: 'Saddle Calfskin Bag',
      variantId: 'v-04-ol-os',
      size: 'One Size',
      color: 'Olive Drab',
      stock: 3,
      threshold: 5
    },
    {
      productId: 'prod-02',
      productName: 'Mulberry Silk Gown',
      variantId: 'v-02-ch-xs',
      size: 'XS',
      color: 'Champagne Luster',
      stock: 3,
      threshold: 5
    }
  ]
};
