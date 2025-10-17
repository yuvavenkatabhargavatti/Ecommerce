'use client';

import React from 'react';

interface ProductDetailProps {
  onCartUpdate: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onCartUpdate }) => {
  return (
    <div>
      <h1>Product Detail Page</h1>
      <p>This will show detailed product information, reviews, and purchase options.</p>
      <p>Coming soon...</p>
    </div>
  );
};

export default ProductDetail;