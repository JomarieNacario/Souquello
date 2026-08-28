export type Language = 'fr' | 'ar' | 'en';

export interface ProductVariant {
  id: string;
  name: string;
  nameAr: string;
  colorCode: string;
  image: string;
  stockCount: number;
  inStock: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  type: 'front' | 'side' | 'interior' | 'model' | 'detail' | 'colors';
  caption: string;
}

export interface BundleOffer {
  id: string;
  quantity: number;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  pricePerUnit: number;
  totalPrice: number;
  originalPrice: number;
  badge?: string;
  badgeAr?: string;
  isPopular?: boolean;
  savings: number;
  gift?: string;
  giftAr?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  verifiedPurchase: boolean;
  comment: string;
  commentAr?: string;
  images?: string[];
  colorPurchased: string;
  helpfulCount: number;
}

export interface MoroccanCity {
  id: string;
  nameFr: string;
  nameAr: string;
  region: string;
  deliveryHours: string;
  shippingFee: number; // 0 for free
  codAvailable: boolean;
}

export interface OrderData {
  orderId: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  selectedVariant: ProductVariant;
  selectedBundle: BundleOffer;
  crossSells: string[];
  totalPrice: number;
  orderDate: string;
  deliveryDate: string;
  notes?: string;
}

export interface CrossSellItem {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  originalPrice: number;
  image: string;
  selected: boolean;
}
