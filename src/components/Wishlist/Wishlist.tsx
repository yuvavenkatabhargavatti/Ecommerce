'use client';

import React from 'react';

interface WishlistProps {
  onCartUpdate: () => void;
}

const Wishlist: React.FC<WishlistProps> = ({ onCartUpdate }) => {
  return (
    <div>
      <h1>Wishlist</h1>
      <p>This will show saved products and allow adding to cart.</p>
      <p>Coming soon...</p>
    </div>
  );
};

export default Wishlist;