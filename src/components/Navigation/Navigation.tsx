'use client';

import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../Button/Button';
import styles from './Navigation.module.scss';

interface NavigationProps {
  user?: any;
  onLogout?: () => void;
  cartItemCount?: number;
}

const Navigation: React.FC<NavigationProps> = ({ user, onLogout, cartItemCount = 0 }) => {
  return (
    <nav className={styles.navigation}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <NavLink to="/home" className={styles.logo}>
            🌟 <span>ShopVerse</span>
          </NavLink>
        </div>

        <div className={styles.searchBar}>
          <input 
            type="text" 
            placeholder="Search amazing products..." 
            className={styles.searchInput}
          />
          <Button variant="primary" size="small">
            🔍 Search
          </Button>
        </div>

        <div className={styles.navLinks}>
          <NavLink 
            to="/home" 
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            🏠 Home
          </NavLink>
          
          <NavLink 
            to="/contact" 
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            � Contact
          </NavLink>

          <NavLink 
            to="/cart" 
            className={({ isActive }) => `${styles.navLink} ${styles.cartLink} ${isActive ? styles.active : ''}`}
          >
            🛒 Cart
            {cartItemCount > 0 && (
              <span className={styles.cartBadge}>{cartItemCount}</span>
            )}
          </NavLink>

          <button className={styles.chatButton}>
            🤖 AI Chat
          </button>
        </div>

        <div className={styles.userSection}>
          {user && (
            <div className={styles.userInfo}>
              <NavLink 
                to="/profile" 
                className={({ isActive }) => `${styles.profileLink} ${isActive ? styles.active : ''}`}
              >
                {user.avatar && (
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className={styles.avatar}
                  />
                )}
                <span>{user.name}</span>
              </NavLink>
            </div>
          )}
          
          {onLogout && (
            <Button variant="secondary" size="small" onClick={onLogout}>
              Logout
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;