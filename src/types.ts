export type CategoryType = 'women' | 'men' | 'accessories' | 'outerwear' | 'footwear' | 'seasonal';

export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorHex: string;
  size: string; // e.g. 'XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42'
  stockQuantity: number;
  imageUrl?: string;
  priceAdjustment?: number;
  additionalPrice?: number;
}

export interface Review {
  id: string;
  productId?: string;
  userId?: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1 to 5
  title: string;
  comment: string;
  fitRating: 'Runs Small' | 'True to Size' | 'Runs Large';
  verifiedPurchase: boolean;
  createdAt: string;
  helpfulCount?: number;
  sizePurchased?: string;
  colorPurchased?: string;
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  brand: string;
  category: CategoryType;
  subcategory: string;
  basePrice: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  seasonalCollection?: string;
  description: string;
  materials: string[];
  careInstructions: string[];
  features?: string[];
  images: string[];
  availableColors: { name: string; hex: string; previewImage?: string }[];
  availableSizes: string[];
  variants: ProductVariant[];
  fitType: 'Slim Fit' | 'Regular Fit' | 'Relaxed Fit' | 'Oversized Fit' | 'Regular' | 'True to Size' | string;
  modelInfo?: {
    height: string;
    wearingSize: string;
  };
}

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  productName: string;
  productSlug?: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  selectedColor: string;
  selectedColorHex: string;
  selectedSize: string;
  selectedVariantId?: string;
  quantity: number;
  maxStock?: number;
}

export interface WishlistItem {
  productId: string;
  productName: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  category?: CategoryType;
  availableSizes: string[];
}

export interface UserAddress {
  id: string;
  fullName: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'ROLE_CUSTOMER' | 'ROLE_ADMIN';
  phone?: string;
  addresses?: UserAddress[];
  preferredSizes?: {
    tops?: string;
    bottoms?: string;
    shoes?: string;
  };
  measurements?: {
    heightCm?: number;
    weightKg?: number;
    chestCm?: number;
    waistCm?: number;
    hipsCm?: number;
    preferredFit?: 'tight' | 'regular' | 'oversized';
  };
  savedMeasurements?: {
    heightCm?: number;
    weightKg?: number;
    chestCm?: number;
    waistCm?: number;
    hipsCm?: number;
    preferredFit?: 'tight' | 'regular' | 'oversized';
  };
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  productId: string;
  productName: string;
  brand: string;
  image: string;
  variantId: string;
  color: string;
  size: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  userEmail?: string;
  customerName: string;
  customerEmail?: string;
  items: OrderItem[];
  shippingAddress: UserAddress;
  shippingMethod: 'STANDARD' | 'EXPRESS' | 'CONCIERGE';
  shippingCost?: number;
  taxAmount?: number;
  discountAmount?: number;
  subtotal?: number;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: 'CREDIT_CARD' | 'APPLE_PAY' | 'PAYPAL' | 'KLARNA';
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED';
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  createdAt: string;
  timeline?: {
    status: OrderStatus;
    title: string;
    description: string;
    timestamp: string;
    completed: boolean;
  }[];
}

export interface FilterState {
  category?: CategoryType | 'all';
  subcategory?: string;
  subcategories?: string[];
  brands: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  inStockOnly: boolean;
  onSaleOnly: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  sortBy: 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  searchQuery?: string;
}

export interface SizeRecommendationRequest {
  productId: string;
  productName: string;
  category: string;
  fitType: string;
  heightCm: number;
  weightKg: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  preferredFit: 'tight' | 'regular' | 'oversized';
  gender?: 'unisex' | 'womens' | 'mens';
  pastBrandSizes?: string;
}

export interface SizeRecommendationResponse {
  recommendedSize: string;
  confidenceScore: number; // 0-100
  alternativeSize?: string;
  fitSummary: string;
  fitDetails: {
    chestFit: 'tight' | 'perfect' | 'roomy';
    waistFit: 'tight' | 'perfect' | 'roomy';
    lengthFit: 'short' | 'ideal' | 'long';
  };
  recommendationReason: string;
  modelComparison: string;
  careAdvice: string;
}

export interface AnalyticsData {
  totalRevenue: number;
  revenueGrowthMonth?: number;
  totalOrders: number;
  ordersGrowthMonth?: number;
  averageOrderValue: number;
  returnRate?: number;
  registeredUsersCount: number;
  activeCustomers?: number;
  dailySales?: { date: string; revenue: number; orders: number }[];
  categorySales?: { category: string; sales: number; percentage: number }[];
  salesByCategory: {
    category: string;
    revenue: number;
    unitsSold: number;
  }[];
  topSellingProducts: {
    id?: string;
    productId: string;
    name?: string;
    productName: string;
    category?: string;
    unitsSold: number;
    revenue: number;
    stockRemaining?: number;
    image?: string;
  }[];
  lowStockAlerts?: {
    productId: string;
    productName: string;
    variantId: string;
    size: string;
    color: string;
    stock: number;
    threshold: number;
  }[];
}

export type AdminAnalytics = AnalyticsData;
