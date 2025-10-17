'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductCard from '../ProductCard/ProductCard';
import { ecommerceService } from '../../services/ecommerceService';
import { mockProducts, categories } from '../../data/mockData';
import { Product } from '../../types/ecommerce';
import styles from './ProductListing.module.scss';

interface ProductListingProps {
  onCartUpdate: () => void;
}

const ProductListing: React.FC<ProductListingProps> = ({ onCartUpdate }) => {
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(category || 'All');
  const [sortBy, setSortBy] = useState<string>('name');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProducts(mockProducts);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (category) {
      const formattedCategory = category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      setSelectedCategory(formattedCategory);
    }
  }, [category]);

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm, priceRange, sortBy]);

  const handleAddToCart = useCallback((product: Product) => {
    const success = ecommerceService.addToCart(product);
    if (success) {
      onCartUpdate();
    }
  }, [onCartUpdate]);

  const handleAddToWishlist = useCallback((productId: string) => {
    ecommerceService.addToWishlist(productId);
  }, []);

  const handleCategoryChange = (newCategory: string) => {
    setSelectedCategory(newCategory);
    const categoryPath = newCategory === 'All' ? '/products' : `/category/${newCategory.toLowerCase().replace(/\s+/g, '-')}`;
    navigate(categoryPath);
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className={styles.productListing}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </h1>
          <p>Discover amazing products at great prices</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.sidebar}>
          <div className={styles.filterSection}>
            <h3>Categories</h3>
            <div className={styles.categoryList}>
              <button
                className={`${styles.categoryItem} ${selectedCategory === 'All' ? styles.active : ''}`}
                onClick={() => handleCategoryChange('All')}
              >
                All Products ({products.length})
              </button>
              {categories.map(cat => {
                const count = products.filter(p => p.category === cat).length;
                return (
                  <button
                    key={cat}
                    className={`${styles.categoryItem} ${selectedCategory === cat ? styles.active : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.filterSection}>
            <h3>Price Range</h3>
            <div className={styles.priceRange}>
              <input
                type="range"
                min="0"
                max="2000"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className={styles.rangeSlider}
              />
              <input
                type="range"
                min="0"
                max="2000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className={styles.rangeSlider}
              />
              <div className={styles.priceLabels}>
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.controls}>
            <div className={styles.searchBar}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            <div className={styles.sortOptions}>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <div className={styles.resultsCount}>
              Showing {filteredProducts.length} of {products.length} products
            </div>
          </div>

          <div className={styles.productsGrid}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  onViewDetails={() => navigate(`/product/${product.id}`)}
                />
              ))
            ) : (
              <div className={styles.noProducts}>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;