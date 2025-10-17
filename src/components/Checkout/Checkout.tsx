'use client';

import React from 'react';

interface CheckoutProps {
  onCartUpdate: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onCartUpdate }) => {
  return (
    <div>
      <h1>Checkout</h1>
      <p>This will handle payment processing and order completion.</p>
      <p>Coming soon...</p>
    </div>
  );
};

export default Checkout;