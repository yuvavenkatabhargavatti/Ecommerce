'use client';

import React from 'react';
import LoginForm from '../LoginForm/LoginForm';
import { demoAuthService } from '../../services/authService';
import styles from './LoginPage.module.scss';

interface LoginPageProps {
  onLoginSuccess?: (userData: any) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const handleLoginSubmit = async (credentials: { email: string; password: string }) => {
    const result = await demoAuthService.login(credentials);
    if (result.success && onLoginSuccess) {
      onLoginSuccess(result.user);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.container}>
        <div className={styles.loginCard}>
          <div className={styles.header}>
            <h1>🌟 ShopVerse</h1>
            <p>Your Ultimate Shopping Destination</p>
          </div>
          
          <LoginForm 
            onSubmit={handleLoginSubmit}
            isLoading={false}
            error=""
            onForgotPassword={() => {}}
          />
          
          <div className={styles.demoInfo}>
            <p><strong>admin@example.com</strong> / admin123</p>
            <p><strong>demo@example.com</strong> / demo123</p>
            <p><strong>user@example.com</strong> / user123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
