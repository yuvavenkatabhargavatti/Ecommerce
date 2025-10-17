'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import ProductCard from '../ProductCard/ProductCard';
import { ecommerceService } from '../../services/ecommerceService';
import { mockProducts, mockDealsOfTheDay, categories, platforms } from '../../data/mockData';
import { Product, DealOfTheDay } from '../../types/ecommerce';
import styles from './Homepage.module.scss';

interface HomepageProps {
  onCartUpdate: () => void;
}

const Homepage: React.FC<HomepageProps> = ({ onCartUpdate }) => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [topDeals, setTopDeals] = useState<Product[]>([]);
  const [dealsOfTheDay, setDealsOfTheDay] = useState<DealOfTheDay[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getCategoryIcon = (category: string): string => {
    const icons: { [key: string]: string } = {
      'Electronics': '📱',
      'Computers': '💻',
      'Audio': '🎧',
      'Fashion': '👕',
      'Home & Kitchen': '🏠',
      'Sports & Outdoors': '⚽',
      'Beauty & Health': '💄',
      'Smart Home': '🏡',
      'Accessories': '👜',
      'Lifestyle': '✨'
    };
    return icons[category] || '📦';
  };

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setFeaturedProducts(ecommerceService.getFeaturedProducts());
      setTopDeals(ecommerceService.getTopDeals());
      setDealsOfTheDay(mockDealsOfTheDay);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    const success = ecommerceService.addToCart(product);
    if (success) {
      onCartUpdate();
      // You could add a toast notification here
    }
  }, [onCartUpdate]);

  const handleAddToWishlist = useCallback((productId: string) => {
    ecommerceService.addToWishlist(productId);
  }, []);

  const formatTimeLeft = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading amazing deals from multiple platforms...</p>
      </div>
    );
  }

  return (
    <div className={styles.homepage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Welcome to ShopVerse</h1>
          <p>Your Ultimate Shopping Destination - Choose Your Category and Start Shopping</p>
          <div className={styles.heroButtons}>
            <Button 
              variant="primary" 
              size="large"
              onClick={() => navigate('/categories')}
            >
              Browse Categories
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section - Main Feature */}
      <section className={styles.categoriesSection}>
        <h2>Shop by Category</h2>
        <p>Discover products perfectly organized for your shopping needs</p>
        <div className={styles.categoriesGrid}>
          {categories.map((category, index) => (
            <div 
              key={category}
              className={styles.categoryCard}
              onClick={() => navigate(`/category/${category.toLowerCase().replace(/\s+/g, '-')}`)}
            >
              <div className={styles.categoryIcon}>
                {getCategoryIcon(category)}
              </div>
              <h3>{category}</h3>
              <p>Explore {category.toLowerCase()} products</p>
              <Button variant="primary" size="small">
                Shop Now
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Deals of the Day */}
      <section className={styles.dealsOfTheDay}>
        <h2>⚡ Flash Deals - Limited Time</h2>
        <div className={styles.dealsGrid}>
          {dealsOfTheDay.map(deal => (
            <div key={deal.product.id} className={styles.dealCard}>
              <div className={styles.dealTimer}>
                <span>⏰ {formatTimeLeft(deal.timeLeft)}</span>
              </div>
              <div className={styles.dealBadge}>
                -{deal.discount}%
              </div>
              <img 
                src={deal.product.images[0]} 
                alt={deal.product.name}
                className={styles.dealImage}
              />
              <div className={styles.dealInfo}>
                <h3>{deal.product.name}</h3>
                <div className={styles.dealPrices}>
                  <span className={styles.dealPrice}>${deal.dealPrice}</span>
                  <span className={styles.originalPrice}>${deal.originalPrice}</span>
                </div>
                <div className={styles.dealProgress}>
                  <div className={styles.progressBar}>
                    <div 
                      className={styles.progress}
                      style={{ width: `${(deal.claimed / deal.total) * 100}%` }}
                    ></div>
                  </div>
                  <span>{deal.claimed}/{deal.total} claimed</span>
                </div>
                <Button
                  variant="primary"
                  size="small"
                  onClick={() => handleAddToCart(deal.product)}
                >
                  Grab Deal 🔥
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <h2>Shop by Category</h2>
        <div className={styles.categoryGrid}>
          {categories.map(category => (
            <div 
              key={category}
              className={styles.categoryCard}
              onClick={() => navigate(`/products/${category.toLowerCase()}`)}
            >
              <div className={styles.categoryIcon}>
                {category === 'Electronics' && '📱'}
                {category === 'Computers' && '💻'}
                {category === 'Audio' && '🎧'}
                {category === 'Fashion' && '👕'}
                {category === 'Home & Kitchen' && '🏠'}
                {category === 'Sports & Outdoors' && '⚽'}
                {category === 'Beauty & Health' && '💄'}
                {category === 'Books' && '📚'}
                {category === 'Toys & Games' && '🎮'}
                {category === 'Automotive' && '🚗'}
              </div>
              <h3>{category}</h3>
              <p>Explore {category.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.featured}>
        <h2>🌟 Featured Products</h2>
        <div className={styles.productsGrid}>
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              onViewDetails={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
      </section>

      {/* Top Deals */}
      <section className={styles.topDeals}>
        <h2>🏷️ Top Deals</h2>
        <div className={styles.productsGrid}>
          {topDeals.slice(0, 4).map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              onViewDetails={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
        <div className={styles.viewMore}>
          <Button
            variant="secondary"
            onClick={() => navigate('/products?deals=true')}
          >
            View All Deals
          </Button>
        </div>
      </section>

      {/* Platform Showcase */}
      <section className={styles.platformShowcase}>
        <h2>Shop from Our Premium Partners</h2>
        <div className={styles.platformCards}>
          {platforms.map(platform => (
            <div key={platform.id} className={styles.platformCard}>
              <div 
                className={styles.platformHeader}
                style={{ backgroundColor: platform.color }}
              >
                <h3>{platform.name}</h3>
              </div>
              <div className={styles.platformContent}>
                <p>Discover amazing products from {platform.name}</p>
                <div className={styles.platformStats}>
                  <span>✅ Verified Products</span>
                  <span>🚚 Fast Shipping</span>
                  <span>💰 Best Prices</span>
                </div>
                <Button
                  variant="secondary"
                  size="small"
                  onClick={() => navigate(`/products?platform=${platform.id}`)}
                >
                  Shop {platform.name}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className={styles.benefits}>
        <h2>Why Choose MultiShop?</h2>
        <div className={styles.benefitsGrid}>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>🔍</div>
            <h3>Price Comparison</h3>
            <p>Compare prices across multiple platforms to find the best deals</p>
          </div>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>🛡️</div>
            <h3>Secure Shopping</h3>
            <p>Shop safely with our verified seller network and buyer protection</p>
          </div>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your orders delivered quickly from multiple fulfillment centers</p>
          </div>
          <div className={styles.benefit}>
            <div className={styles.benefitIcon}>💬</div>
            <h3>24/7 Support</h3>
            <p>Get help anytime with our dedicated customer support team</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;