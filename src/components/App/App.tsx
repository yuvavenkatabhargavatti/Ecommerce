'use client';

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../LoginPage/LoginPage';
import Homepage from '../Homepage/Homepage';
import ProductListing from '../ProductListing/ProductListing';
import ProductDetail from '../ProductDetail/ProductDetail';
import ShoppingCart from '../ShoppingCart/ShoppingCart';
import Checkout from '../Checkout/Checkout';
import UserProfile from '../UserProfile/UserProfile';
import Wishlist from '../Wishlist/Wishlist';
import Contact from '../Contact/Contact';
import Navigation from '../Navigation/Navigation';
import { userStorage } from '../../services/authService';
import { ecommerceService } from '../../services/ecommerceService';
import styles from './App.module.scss';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);
  const [cartItemCount, setCartItemCount] = React.useState(0);

  React.useEffect(() => {
    const currentUser = userStorage.getCurrentUser();
    const isLoggedIn = userStorage.isAuthenticated();
    
    setIsAuthenticated(isLoggedIn);
    setUser(currentUser);
    
    // Initialize e-commerce service
    ecommerceService.init();
    setCartItemCount(ecommerceService.getCartItemCount());
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    userStorage.logout();
    setUser(null);
    setIsAuthenticated(false);
    ecommerceService.clearCart();
    setCartItemCount(0);
  };

  const updateCartCount = () => {
    setCartItemCount(ecommerceService.getCartItemCount());
  };

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLogin} />;
  }

  return (
    <Router>
      <div className={styles.app}>
        <Navigation 
          user={user} 
          onLogout={handleLogout} 
          cartItemCount={cartItemCount}
        />
        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route 
              path="/home" 
              element={<Homepage onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/products" 
              element={<ProductListing onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/category/:category" 
              element={<ProductListing onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/contact" 
              element={<Contact />} 
            />
            <Route 
              path="/products/:category" 
              element={<ProductListing onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/product/:id" 
              element={<ProductDetail onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/cart" 
              element={<ShoppingCart onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/checkout" 
              element={<Checkout onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/wishlist" 
              element={<Wishlist onCartUpdate={updateCartCount} />} 
            />
            <Route 
              path="/profile" 
              element={<UserProfile user={user} onLogout={handleLogout} />} 
            />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;