// Mock data for ShopVerse - Your Unique E-commerce Platform
import { Product, User, DealOfTheDay } from '../types/ecommerce';

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'TechMax Pro Smartphone 128GB',
    description: 'Premium smartphone with AI-powered camera, ultra-fast processor, and sleek design',
    price: 899,
    originalPrice: 1099,
    discount: 18,
    rating: 4.8,
    reviews: 15420,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
    category: 'Electronics',
    brand: 'TechMax',
    inStock: true,
    seller: 'ShopVerse Store',
    platform: 'shopverse',
    shipping: { cost: 0, estimatedDays: 2, free: true },
    features: ['AI Camera', '5000mAh Battery', 'Wireless Charging', '5G Ready'],
    specifications: {
      'Screen Size': '6.5"',
      'Storage': '128GB',
      'Camera': '64MP AI',
      'Battery': '5000mAh'
    }
  },
  {
    id: 'p2',
    name: 'SoundWave Elite Wireless Headphones',
    description: 'Premium audio experience with active noise cancellation and crystal-clear sound',
    price: 249,
    originalPrice: 329,
    discount: 24,
    rating: 4.7,
    reviews: 8930,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
    category: 'Audio',
    brand: 'SoundWave',
    inStock: true,
    seller: 'SoundWave Official',
    platform: 'shopverse',
    shipping: { cost: 0, estimatedDays: 3, free: true },
    features: ['Active Noise Canceling', '40h Battery', 'Quick Charge', 'Premium Sound'],
    specifications: {
      'Battery Life': '40 hours',
      'Weight': '260g',
      'Drivers': '40mm',
      'Frequency': '20Hz-20kHz'
    }
  },
  {
    id: 'p3',
    name: 'UltraBook Pro 15-inch Laptop',
    description: 'High-performance laptop with cutting-edge processor and stunning display',
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    rating: 4.9,
    reviews: 12340,
    images: ['https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400'],
    category: 'Computers',
    brand: 'UltraBook',
    inStock: true,
    seller: 'Tech Hub Store',
    platform: 'tech_hub',
    shipping: { cost: 0, estimatedDays: 2, free: true },
    features: ['16GB RAM', '15.6" 4K Display', '20h Battery', 'Fast Charging'],
    specifications: {
      'Processor': 'Intel Core i7',
      'Memory': '16GB DDR5',
      'Storage': '512GB SSD',
      'Display': '15.6" 4K OLED'
    }
  },
  {
    id: 'p4',
    name: 'CrystalView 65" 4K Smart Display',
    description: 'Premium 4K Smart TV with AI-enhanced picture quality and immersive sound',
    price: 1199,
    originalPrice: 1599,
    discount: 25,
    rating: 4.6,
    reviews: 5670,
    images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400'],
    category: 'Electronics',
    brand: 'CrystalView',
    inStock: true,
    seller: 'Premium Electronics',
    platform: 'premium_brands',
    shipping: { cost: 0, estimatedDays: 3, free: true },
    features: ['AI Picture', 'Dolby Vision', 'Smart OS', 'Voice Control'],
    specifications: {
      'Screen Size': '65"',
      'Resolution': '4K Ultra HD',
      'HDR': 'Dolby Vision',
      'Refresh Rate': '120Hz'
    }
  },
  {
    id: 'p5',
    name: 'UrbanStep Athletic Sneakers',
    description: 'Stylish and comfortable sneakers perfect for urban adventures and workouts',
    price: 129,
    originalPrice: 180,
    discount: 28,
    rating: 4.5,
    reviews: 3420,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
    category: 'Fashion',
    brand: 'UrbanStep',
    inStock: true,
    seller: 'Fashion Zone',
    platform: 'fashion_zone',
    shipping: { cost: 0, estimatedDays: 4, free: true },
    features: ['Comfort Foam', 'Breathable Fabric', 'Anti-Slip Sole', 'Eco-Friendly'],
    specifications: {
      'Material': 'Recycled Fabric',
      'Sole': 'Eco Rubber',
      'Closure': 'Lace-up',
      'Heel Height': '1.2"'
    }
  },
  {
    id: 'p6',
    name: 'ChefMaster Multi-Cook Pro',
    description: '8-in-1 Smart Cooking Appliance for modern kitchens',
    price: 159,
    originalPrice: 199,
    discount: 20,
    rating: 4.8,
    reviews: 28340,
    images: ['https://images.unsplash.com/photo-1556909114-fdc88df1c69b?w=400'],
    category: 'Home & Kitchen',
    brand: 'ChefMaster',
    inStock: true,
    seller: 'Local Kitchen Store',
    platform: 'local_store',
    shipping: { cost: 0, estimatedDays: 1, free: true },
    features: ['8-in-1 Functions', 'Smart Controls', 'App Connected', 'Easy Clean'],
    specifications: {
      'Capacity': '6 Quart',
      'Functions': '8',
      'Material': 'Stainless Steel',
      'Warranty': '2 Years'
    }
  },
  {
    id: 'p7',
    name: 'GlowSkin Beauty Serum Set',
    description: 'Complete skincare routine with vitamin C serum and hyaluronic acid',
    price: 89,
    originalPrice: 129,
    discount: 31,
    rating: 4.9,
    reviews: 7650,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'],
    category: 'Beauty & Health',
    brand: 'GlowSkin',
    inStock: true,
    seller: 'Beauty Essentials',
    platform: 'premium_brands',
    shipping: { cost: 0, estimatedDays: 2, free: true },
    features: ['Vitamin C', 'Hyaluronic Acid', 'Anti-Aging', 'Natural Ingredients'],
    specifications: {
      'Volume': '30ml each',
      'Type': 'Serum Set',
      'Skin Type': 'All Skin Types',
      'Ingredients': 'Natural & Organic'
    }
  },
  {
    id: 'p8',
    name: 'EcoFit Yoga Mat Premium',
    description: 'Eco-friendly yoga mat made from natural rubber with perfect grip',
    price: 79,
    originalPrice: 99,
    discount: 20,
    rating: 4.7,
    reviews: 4320,
    images: ['https://images.unsplash.com/photo-1506629905607-84d42d04abd7?w=400'],
    category: 'Sports & Outdoors',
    brand: 'EcoFit',
    inStock: true,
    seller: 'Fitness World',
    platform: 'local_store',
    shipping: { cost: 0, estimatedDays: 3, free: true },
    features: ['Natural Rubber', 'Extra Grip', 'Eco-Friendly', 'Alignment Marks'],
    specifications: {
      'Dimensions': '72" x 24"',
      'Thickness': '6mm',
      'Material': '100% Natural Rubber',
      'Weight': '2.5 lbs'
    }
  },
  {
    id: 'p9',
    name: 'SmartHome Hub Controller',
    description: 'Central control hub for all your smart home devices with voice assistant',
    price: 199,
    originalPrice: 249,
    discount: 20,
    rating: 4.6,
    reviews: 2890,
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'],
    category: 'Electronics',
    brand: 'SmartHome',
    inStock: true,
    seller: 'Tech Hub Store',
    platform: 'tech_hub',
    shipping: { cost: 0, estimatedDays: 2, free: true },
    features: ['Voice Control', 'App Integration', 'Multi-Device', 'Easy Setup'],
    specifications: {
      'Connectivity': 'WiFi, Bluetooth, Zigbee',
      'Compatibility': 'Alexa, Google, Apple',
      'Range': 'Up to 100ft',
      'Warranty': '1 Year'
    }
  },
  {
    id: 'p10',
    name: 'ArtisanCraft Leather Messenger Bag',
    description: 'Handcrafted leather messenger bag perfect for work and travel',
    price: 149,
    originalPrice: 199,
    discount: 25,
    rating: 4.8,
    reviews: 1560,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'],
    category: 'Fashion',
    brand: 'ArtisanCraft',
    inStock: true,
    seller: 'Luxury Accessories',
    platform: 'premium_brands',
    shipping: { cost: 0, estimatedDays: 4, free: true },
    features: ['Genuine Leather', 'Laptop Compartment', 'Adjustable Strap', 'Handcrafted'],
    specifications: {
      'Material': '100% Genuine Leather',
      'Dimensions': '15" x 11" x 4"',
      'Laptop Size': 'Up to 15"',
      'Color': 'Brown, Black'
    }
  }
];

export const mockDealsOfTheDay: DealOfTheDay[] = [
  {
    product: mockProducts[1], // SoundWave Headphones
    originalPrice: 329,
    dealPrice: 199,
    discount: 40,
    timeLeft: 14400, // 4 hours in seconds
    claimed: 245,
    total: 500
  },
  {
    product: mockProducts[4], // UrbanStep Sneakers
    originalPrice: 180,
    dealPrice: 99,
    discount: 45,
    timeLeft: 7200, // 2 hours in seconds
    claimed: 78,
    total: 100
  }
];

export const mockUser: User = {
  id: 'u1',
  name: 'John Smith',
  email: 'john.smith@email.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
  addresses: [
    {
      id: 'a1',
      type: 'home',
      name: 'John Smith',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      isDefault: true
    }
  ],
  paymentMethods: [
    {
      id: 'pm1',
      type: 'credit',
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2027,
      isDefault: true
    }
  ],
  orderHistory: [],
  wishlist: ['p2', 'p3'],
  preferences: {
    currency: 'USD',
    language: 'en',
    notifications: {
      email: true,
      push: true,
      deals: true,
      orderUpdates: true
    },
    theme: 'light'
  }
};

export const categories = [
  'Electronics',
  'Computers', 
  'Audio',
  'Fashion',
  'Home & Kitchen',
  'Sports & Outdoors',
  'Beauty & Health',
  'Smart Home',
  'Accessories',
  'Lifestyle'
];

export const platforms = [
  { id: 'shopverse', name: 'ShopVerse Main', color: '#6366f1' },
  { id: 'tech_hub', name: 'Tech Hub', color: '#0ea5e9' },
  { id: 'fashion_zone', name: 'Fashion Zone', color: '#ec4899' },
  { id: 'premium_brands', name: 'Premium Brands', color: '#f59e0b' },
  { id: 'local_store', name: 'Local Partners', color: '#10b981' }
];