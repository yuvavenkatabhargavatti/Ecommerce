// E-commerce TypeScript interfaces
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  images: string[];
  category: string;
  brand: string;
  inStock: boolean;
  seller: string;
  platform: 'shopverse' | 'local_store' | 'premium_brands' | 'tech_hub' | 'fashion_zone';
  shipping: {
    cost: number;
    estimatedDays: number;
    free: boolean;
  };
  features: string[];
  specifications?: { [key: string]: string };
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  orderHistory: Order[];
  wishlist: string[];
  preferences: UserPreferences;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'paypal' | 'apple_pay' | 'google_pay';
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  estimatedDelivery: string;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  trackingNumber?: string;
}

export interface UserPreferences {
  currency: 'USD' | 'EUR' | 'GBP' | 'JPY';
  language: 'en' | 'es' | 'fr' | 'de' | 'ja';
  notifications: {
    email: boolean;
    push: boolean;
    deals: boolean;
    orderUpdates: boolean;
  };
  theme: 'light' | 'dark' | 'auto';
}

export interface SearchFilters {
  category?: string;
  platform?: string[];
  priceRange?: [number, number];
  rating?: number;
  brand?: string[];
  inStock?: boolean;
  freeShipping?: boolean;
  discount?: boolean;
}

export interface DealOfTheDay {
  product: Product;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  timeLeft: number;
  claimed: number;
  total: number;
}