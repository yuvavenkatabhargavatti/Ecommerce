'use client';

import React from 'react';

interface ShoppingCartProps {
  onCartUpdate: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({ onCartUpdate }) => {
  return (
    <div>
      <h1>Shopping Cart</h1>
      <p>This will show cart items, quantities, and checkout options.</p>
      <p>Coming soon...</p>
    </div>
  );
};

export default ShoppingCart;