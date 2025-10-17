'use client';

import { authAPI, handleAPIError } from './api';

// User storage management
export const userStorage = {
  // Store user data
  setUser: (user) => {
    try {
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('loginTime', new Date().toISOString());
    } catch (error) {
      console.error('Failed to store user data:', error);
    }
  },

  // Get stored user
  getUser: () => {
    try {
      const userString = localStorage.getItem('user');
      return userString ? JSON.parse(userString) : null;
    } catch (error) {
      console.error('Failed to retrieve user data:', error);
      return null;
    }
  },

  // Store authentication token
  setToken: (token) => {
    try {
      localStorage.setItem('authToken', token);
    } catch (error) {
      console.error('Failed to store auth token:', error);
    }
  },

  // Get authentication token
  getToken: () => {
    try {
      return localStorage.getItem('authToken');
    } catch (error) {
      console.error('Failed to retrieve auth token:', error);
      return null;
    }
  },

  // Clear all user data
  clearUserData: () => {
    try {
      localStorage.removeItem('user');
      localStorage.removeItem('authToken');
      localStorage.removeItem('loginTime');
      sessionStorage.removeItem('passwordResetToken');
    } catch (error) {
      console.error('Failed to clear user data:', error);
    }
  },

  // Get login time
  getLoginTime: () => {
    try {
      const loginTime = localStorage.getItem('loginTime');
      return loginTime ? new Date(loginTime) : null;
    } catch (error) {
      console.error('Failed to retrieve login time:', error);
      return null;
    }
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    return userStorage.getUser();
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },

  // Logout user
  logout: () => {
    userStorage.clearUserData();
  }
};

// Enhanced authentication service
export const authService = {
  // Login with enhanced error handling and storage
  login: async (credentials) => {
    try {
      // Validate credentials
      if (!credentials.email || !credentials.password) {
        throw new Error('Email and password are required');
      }

      // Attempt login
      const response = await authAPI.login(credentials);
      
      if (response.token && response.user) {
        // Store user data and token
        userStorage.setUser(response.user);
        userStorage.setToken(response.token);
        
        return {
          success: true,
          message: `Welcome back, ${response.user.name}!`,
          user: response.user
        };
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      const errorMessage = handleAPIError(error);
      
      return {
        success: false,
        message: errorMessage,
        user: null
      };
    }
  },

  // Register new user
  register: async (userData) => {
    try {
      // Validate user data
      if (!userData.name || !userData.email || !userData.password) {
        throw new Error('All fields are required');
      }

      if (userData.password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }

      if (!/^\S+@\S+\.\S+$/.test(userData.email)) {
        throw new Error('Please enter a valid email address');
      }

      // Attempt registration
      const response = await authAPI.register(userData);
      
      return {
        success: true,
        message: response.message || 'Account created successfully! You can now log in.',
        user: response.user
      };
    } catch (error) {
      const errorMessage = handleAPIError(error);
      
      return {
        success: false,
        message: errorMessage,
        user: null
      };
    }
  },

  // Forgot password - send OTP
  forgotPassword: async (email) => {
    try {
      if (!email) {
        throw new Error('Email is required');
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        throw new Error('Please enter a valid email address');
      }

      const response = await authAPI.forgotPassword(email);
      
      return {
        success: true,
        message: response.message || 'OTP sent to your email address'
      };
    } catch (error) {
      const errorMessage = handleAPIError(error);
      
      return {
        success: false,
        message: errorMessage
      };
    }
  },

  // Verify OTP
  verifyOTP: async (email, otp) => {
    try {
      if (!email || !otp) {
        throw new Error('Email and OTP are required');
      }

      if (!/^\d{6}$/.test(otp)) {
        throw new Error('OTP must be a 6-digit number');
      }

      const response = await authAPI.verifyOTP(email, otp);
      
      return {
        success: true,
        message: response.message || 'OTP verified successfully',
        passwordResetToken: response.passwordResetToken
      };
    } catch (error) {
      const errorMessage = handleAPIError(error);
      
      return {
        success: false,
        message: errorMessage,
        remainingAttempts: error.response?.data?.remainingAttempts
      };
    }
  },

  // Reset password
  resetPassword: async (email, newPassword) => {
    try {
      if (!email || !newPassword) {
        throw new Error('Email and new password are required');
      }

      if (newPassword.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }

      const response = await authAPI.resetPassword(email, newPassword);
      
      return {
        success: true,
        message: response.message || 'Password reset successfully! You can now log in.'
      };
    } catch (error) {
      const errorMessage = handleAPIError(error);
      
      return {
        success: false,
        message: errorMessage
      };
    }
  },

  // Logout
  logout: () => {
    try {
      authAPI.logout();
      userStorage.clearUserData();
      
      return {
        success: true,
        message: 'Logged out successfully'
      };
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local data even if API call fails
      userStorage.clearUserData();
      
      return {
        success: true,
        message: 'Logged out successfully'
      };
    }
  },

  // Get current user
  getCurrentUser: () => {
    return userStorage.getUser();
  },

  // Check authentication status
  isAuthenticated: () => {
    return userStorage.isAuthenticated();
  },

  // Get session info
  getSessionInfo: () => {
    const user = userStorage.getUser();
    const loginTime = userStorage.getLoginTime();
    const token = userStorage.getToken();

    return {
      user,
      loginTime,
      isAuthenticated: !!(user && token),
      sessionDuration: loginTime ? Date.now() - loginTime.getTime() : 0
    };
  }
};

// Demo mode service for testing without backend
export const demoAuthService = {
  // Demo users
  demoUsers: [
    { 
      id: 1, 
      name: 'Admin User', 
      email: 'admin@example.com', 
      password: 'admin123',
      createdAt: '2024-01-01',
      lastLogin: null
    },
    { 
      id: 2, 
      name: 'Demo User', 
      email: 'demo@example.com', 
      password: 'demo123',
      createdAt: '2024-01-01',
      lastLogin: null
    },
    { 
      id: 3, 
      name: 'Test User', 
      email: 'test@example.com', 
      password: 'test123',
      createdAt: '2024-01-01',
      lastLogin: null
    }
  ],

  // Demo login
  login: async (credentials) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = demoAuthService.demoUsers.find(
          u => u.email === credentials.email && u.password === credentials.password
        );

        if (user) {
          const userWithoutPassword = { ...user };
          delete userWithoutPassword.password;
          userWithoutPassword.lastLogin = new Date().toISOString();

          // Store in demo mode
          userStorage.setUser(userWithoutPassword);
          userStorage.setToken(`demo-token-${user.id}-${Date.now()}`);

          resolve({
            success: true,
            message: `Welcome back, ${user.name}!`,
            user: userWithoutPassword
          });
        } else {
          resolve({
            success: false,
            message: 'Invalid email or password',
            user: null
          });
        }
      }, 1000); // Simulate API delay
    });
  },

  // Demo register
  register: async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check if user already exists
        const existingUser = demoAuthService.demoUsers.find(
          u => u.email === userData.email
        );

        if (existingUser) {
          resolve({
            success: false,
            message: 'User with this email already exists',
            user: null
          });
        } else {
          const newUser = {
            id: demoAuthService.demoUsers.length + 1,
            name: userData.name,
            email: userData.email,
            createdAt: new Date().toISOString(),
            lastLogin: null
          };

          demoAuthService.demoUsers.push({
            ...newUser,
            password: userData.password
          });

          resolve({
            success: true,
            message: 'Account created successfully! You can now log in.',
            user: newUser
          });
        }
      }, 1000);
    });
  },

  // Demo forgot password
  forgotPassword: async (email) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = demoAuthService.demoUsers.find(u => u.email === email);
        
        if (user) {
          // Store demo OTP
          sessionStorage.setItem('demoOTP', '123456');
          sessionStorage.setItem('demoOTPEmail', email);
          sessionStorage.setItem('demoOTPExpiry', (Date.now() + 10 * 60 * 1000).toString());
        }

        resolve({
          success: true,
          message: 'Demo OTP: 123456 (valid for 10 minutes)'
        });
      }, 1000);
    });
  },

  // Demo verify OTP
  verifyOTP: async (email, otp) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const storedOTP = sessionStorage.getItem('demoOTP');
        const storedEmail = sessionStorage.getItem('demoOTPEmail');
        const expiry = parseInt(sessionStorage.getItem('demoOTPExpiry') || '0');

        if (Date.now() > expiry) {
          resolve({
            success: false,
            message: 'OTP has expired. Please request a new one.'
          });
        } else if (email !== storedEmail || otp !== storedOTP) {
          resolve({
            success: false,
            message: 'Invalid OTP. Demo OTP is: 123456'
          });
        } else {
          // Generate demo reset token
          sessionStorage.setItem('demoResetToken', `demo-reset-${Date.now()}`);
          
          resolve({
            success: true,
            message: 'OTP verified successfully'
          });
        }
      }, 1000);
    });
  },

  // Demo reset password
  resetPassword: async (email, newPassword) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const resetToken = sessionStorage.getItem('demoResetToken');
        
        if (!resetToken) {
          resolve({
            success: false,
            message: 'Reset token not found. Please restart the password reset process.'
          });
        } else {
          // Update demo user password
          const userIndex = demoAuthService.demoUsers.findIndex(u => u.email === email);
          if (userIndex !== -1) {
            demoAuthService.demoUsers[userIndex].password = newPassword;
          }

          // Clear demo session data
          sessionStorage.removeItem('demoOTP');
          sessionStorage.removeItem('demoOTPEmail');
          sessionStorage.removeItem('demoOTPExpiry');
          sessionStorage.removeItem('demoResetToken');

          resolve({
            success: true,
            message: 'Password reset successfully! You can now log in with your new password.'
          });
        }
      }, 1000);
    });
  }
};

export default authService;