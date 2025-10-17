// E-commerce service with cart and wishlist management
import { Product, CartItem, User, SearchFilters } from '../types/ecommerce';
import { mockProducts, mockUser } from '../data/mockData';

class EcommerceService {
  private cart: CartItem[] = [];
  private user: User = mockUser;

  // Cart Management
  getCart(): CartItem[] {
    return this.cart;
  }

  addToCart(product: Product, quantity: number = 1): boolean {
    try {
      const existingItem = this.cart.find(item => item.product.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        this.cart.push({ product, quantity });
      }
      
      this.saveCart();
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  }

  removeFromCart(productId: string): boolean {
    try {
      this.cart = this.cart.filter(item => item.product.id !== productId);
      this.saveCart();
      return true;
    } catch (error) {
      console.error('Error removing from cart:', error);
      return false;
    }
  }

  updateCartQuantity(productId: string, quantity: number): boolean {
    try {
      const item = this.cart.find(item => item.product.id === productId);
      if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
          this.removeFromCart(productId);
        } else {
          this.saveCart();
        }
      }
      return true;
    } catch (error) {
      console.error('Error updating cart quantity:', error);
      return false;
    }
  }

  clearCart(): void {
    this.cart = [];
    this.saveCart();
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }

  getCartItemCount(): number {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  // Wishlist Management
  getWishlist(): string[] {
    return this.user.wishlist;
  }

  addToWishlist(productId: string): boolean {
    try {
      if (!this.user.wishlist.includes(productId)) {
        this.user.wishlist.push(productId);
        this.saveUser();
      }
      return true;
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      return false;
    }
  }

  removeFromWishlist(productId: string): boolean {
    try {
      this.user.wishlist = this.user.wishlist.filter(id => id !== productId);
      this.saveUser();
      return true;
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      return false;
    }
  }

  isInWishlist(productId: string): boolean {
    return this.user.wishlist.includes(productId);
  }

  // Product Search and Filtering
  searchProducts(query: string, filters?: SearchFilters): Product[] {
    let results = mockProducts;

    // Text search
    if (query) {
      const searchTerm = query.toLowerCase();
      results = results.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );
    }

    // Apply filters
    if (filters) {
      if (filters.category) {
        results = results.filter(product => product.category === filters.category);
      }

      if (filters.platform && filters.platform.length > 0) {
        results = results.filter(product => filters.platform!.includes(product.platform));
      }

      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        results = results.filter(product => product.price >= min && product.price <= max);
      }

      if (filters.rating) {
        results = results.filter(product => product.rating >= filters.rating!);
      }

      if (filters.brand && filters.brand.length > 0) {
        results = results.filter(product => filters.brand!.includes(product.brand));
      }

      if (filters.inStock) {
        results = results.filter(product => product.inStock);
      }

      if (filters.freeShipping) {
        results = results.filter(product => product.shipping.free);
      }

      if (filters.discount) {
        results = results.filter(product => product.discount && product.discount > 0);
      }
    }

    return results;
  }

  getProductById(id: string): Product | undefined {
    return mockProducts.find(product => product.id === id);
  }

  getProductsByCategory(category: string): Product[] {
    return mockProducts.filter(product => product.category === category);
  }

  getProductsByPlatform(platform: string): Product[] {
    return mockProducts.filter(product => product.platform === platform);
  }

  getFeaturedProducts(): Product[] {
    return mockProducts.filter(product => product.rating >= 4.5).slice(0, 6);
  }

  getTopDeals(): Product[] {
    return mockProducts
      .filter(product => product.discount && product.discount > 20)
      .sort((a, b) => (b.discount || 0) - (a.discount || 0))
      .slice(0, 8);
  }

  // User Management
  getCurrentUser(): User {
    return this.user;
  }

  updateUser(userData: Partial<User>): boolean {
    try {
      this.user = { ...this.user, ...userData };
      this.saveUser();
      return true;
    } catch (error) {
      console.error('Error updating user:', error);
      return false;
    }
  }

  // Comparison
  compareProducts(productIds: string[]): Product[] {
    return productIds.map(id => this.getProductById(id)).filter(Boolean) as Product[];
  }

  // Price tracking simulation
  trackPrice(productId: string): Promise<{ currentPrice: number; priceHistory: number[] }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = this.getProductById(productId);
        if (product) {
          // Simulate price history
          const priceHistory = Array.from({ length: 30 }, (_, i) => {
            const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
            return Math.round(product.price * (1 + variation));
          });
          
          resolve({
            currentPrice: product.price,
            priceHistory
          });
        }
      }, 1000);
    });
  }

  // Recommendations
  getRecommendations(productId?: string): Product[] {
    if (productId) {
      const product = this.getProductById(productId);
      if (product) {
        // Return products from same category or brand
        return mockProducts
          .filter(p => 
            p.id !== productId && 
            (p.category === product.category || p.brand === product.brand)
          )
          .slice(0, 4);
      }
    }
    
    // Return popular products
    return mockProducts
      .sort((a, b) => b.reviews - a.reviews)
      .slice(0, 6);
  }

  // Local storage helpers
  private saveCart(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('ecommerce_cart', JSON.stringify(this.cart));
    }
  }

  private saveUser(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('ecommerce_user', JSON.stringify(this.user));
    }
  }

  private loadCart(): void {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ecommerce_cart');
      if (saved) {
        this.cart = JSON.parse(saved);
      }
    }
  }

  private loadUser(): void {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ecommerce_user');
      if (saved) {
        this.user = { ...this.user, ...JSON.parse(saved) };
      }
    }
  }

  // Initialize service
  init(): void {
    this.loadCart();
    this.loadUser();
  }
}

export const ecommerceService = new EcommerceService();

// Initialize when imported
if (typeof window !== 'undefined') {
  ecommerceService.init();
}