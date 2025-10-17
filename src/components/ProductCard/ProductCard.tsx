'use client';

import React from 'react';
import Button from '../Button/Button';
import { Product } from '../../types/ecommerce';
import { ecommerceService } from '../../services/ecommerceService';
import styles from './ProductCard.module.scss';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (productId: string) => void;
  onViewDetails: () => void;
  showPlatform?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  onAddToWishlist, 
  onViewDetails,
  showPlatform = true 
}) => {
  const isInWishlist = ecommerceService.isInWishlist(product.id);
  
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWishlist) {
      ecommerceService.removeFromWishlist(product.id);
    } else {
      onAddToWishlist(product.id);
    }
  };

  const handleAddToCartClick = () => {
    onAddToCart(product);
  };

  const getPlatformColor = (platform: string): string => {
    const colors: { [key: string]: string } = {
      amazon: '#ff9900',
      temu: '#ff6b35',
      ebay: '#0064d2',
      walmart: '#004c91',
      aliexpress: '#ff6a00'
    };
    return colors[platform] || '#666';
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <div className={styles.stars}>
        {'★'.repeat(fullStars)}
        {hasHalfStar && '☆'}
        {'☆'.repeat(emptyStars)}
      </div>
    );
  };

  return (
    <div className={styles.productCard} onClick={onViewDetails}>
      <div className={styles.imageContainer}>
        <img 
          src={product.images[0]} 
          alt={product.name}
          className={styles.productImage}
        />
        
        {product.discount && product.discount > 0 && (
          <div className={styles.discountBadge}>
            -{product.discount}%
          </div>
        )}
        
        {showPlatform && (
          <div 
            className={styles.platformBadge}
            style={{ backgroundColor: getPlatformColor(product.platform) }}
          >
            {product.platform}
          </div>
        )}
        
        <button
          className={`${styles.wishlistBtn} ${isInWishlist ? styles.active : ''}`}
          onClick={handleWishlistClick}
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isInWishlist ? '❤️' : '🤍'}
        </button>
        
        {!product.inStock && (
          <div className={styles.outOfStock}>
            Out of Stock
          </div>
        )}
      </div>
      
      <div className={styles.productInfo}>
        <h3 className={styles.productName}>{product.name}</h3>
        <p className={styles.productBrand}>{product.brand}</p>
        
        <div className={styles.rating}>
          {renderStars(product.rating)}
          <span className={styles.ratingText}>
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>
        
        <div className={styles.pricing}>
          <span className={styles.currentPrice}>${product.price}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className={styles.originalPrice}>${product.originalPrice}</span>
          )}
        </div>
        
        <div className={styles.shipping}>
          {product.shipping.free ? (
            <span className={styles.freeShipping}>🚚 Free Shipping</span>
          ) : (
            <span className={styles.shippingCost}>
              🚚 ${product.shipping.cost} shipping
            </span>
          )}
          <span className={styles.deliveryTime}>
            {product.shipping.estimatedDays} days delivery
          </span>
        </div>
        
        {product.features && product.features.length > 0 && (
          <div className={styles.features}>
            {product.features.slice(0, 2).map((feature, index) => (
              <span key={index} className={styles.feature}>
                ✓ {feature}
              </span>
            ))}
          </div>
        )}
        
        <div className={styles.actions}>
          <Button
            variant="primary"
            size="small"
            onClick={handleAddToCartClick}
            disabled={!product.inStock}
          >
            {product.inStock ? '🛒 Add to Cart' : 'Out of Stock'}
          </Button>
          
          <Button
            variant="secondary"
            size="small"
            onClick={onViewDetails}
          >
            👁️ View
          </Button>
        </div>
        
        <div className={styles.seller}>
          <span>Sold by: {product.seller}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;