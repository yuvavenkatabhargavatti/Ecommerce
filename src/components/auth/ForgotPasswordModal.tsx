'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { authAPI, handleAPIError } from '../../services/api';
import styles from './ForgotPasswordModal.module.scss';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  useDemoMode?: boolean;
}

type Step = 'email' | 'otp' | 'reset';

interface FormData {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

interface FormErrors {
  email?: string;
  otp?: string;
  newPassword?: string;
  confirmPassword?: string;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess, 
  onError,
  useDemoMode = false
}) => {
  const [currentStep, setCurrentStep] = useState<Step>('email');
  const [formData, setFormData] = useState<FormData>({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  
  // OTP timer state
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResendOtp, setCanResendOtp] = useState(false);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentStep('email');
      setFormData({ email: '', otp: '', newPassword: '', confirmPassword: '' });
      setErrors({});
      setTouched({});
      setIsLoading(false);
      setOtpTimer(0);
      setCanResendOtp(false);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isLoading) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, isLoading]);

  // OTP countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(prev => {
          if (prev <= 1) {
            setCanResendOtp(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [otpTimer]);

  const validateField = useCallback((name: string, value: string) => {
    let error = '';

    switch (name) {
      case 'email':
        if (!value) {
          error = 'Email is required';
        } else if (!/^\S+@\S+\.\S+$/.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;
      case 'otp':
        if (!value) {
          error = 'OTP is required';
        } else if (!/^\d{6}$/.test(value)) {
          error = 'OTP must be 6 digits';
        }
        break;
      case 'newPassword':
        if (!value) {
          error = 'New password is required';
        } else if (value.length < 8) {
          error = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          error = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
        }
        break;
      case 'confirmPassword':
        if (!value) {
          error = 'Please confirm your new password';
        } else if (value !== formData.newPassword) {
          error = 'Passwords do not match';
        }
        break;
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));

    return !error;
  }, [formData.newPassword]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Special handling for OTP input
    if (name === 'otp') {
      const numericValue = value.replace(/\D/g, '').slice(0, 6);
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }

    // Re-validate confirm password if new password changes
    if (name === 'newPassword' && formData.confirmPassword && touched.confirmPassword) {
      validateField('confirmPassword', formData.confirmPassword);
    }
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    validateField(name, value);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateField('email', formData.email)) {
      setTouched({ email: true });
      return;
    }

    setIsLoading(true);

    try {
      let result;
      
      if (useDemoMode) {
        const { demoAuthService } = await import('../../services/authService');
        result = await demoAuthService.forgotPassword(formData.email.trim());
      } else {
        const apiResult = await authAPI.forgotPassword(formData.email.trim());
        result = { success: true, message: apiResult.message };
      }

      if (result.success) {
        onSuccess(result.message);
        setCurrentStep('otp');
        setOtpTimer(300); // 5 minutes
        setCanResendOtp(false);
      } else {
        onError(result.message);
      }
    } catch (error) {
      onError(handleAPIError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateField('otp', formData.otp)) {
      setTouched({ otp: true });
      return;
    }

    setIsLoading(true);

    try {
      let result;
      
      if (useDemoMode) {
        const { demoAuthService } = await import('../../services/authService');
        result = await demoAuthService.verifyOTP(formData.email, formData.otp);
      } else {
        const apiResult = await authAPI.verifyOTP(formData.email, formData.otp);
        result = { success: true, message: apiResult.message };
      }

      if (result.success) {
        onSuccess(result.message);
        setCurrentStep('reset');
      } else {
        onError(result.message);
      }
    } catch (error) {
      onError(handleAPIError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newPasswordValid = validateField('newPassword', formData.newPassword);
    const confirmPasswordValid = validateField('confirmPassword', formData.confirmPassword);

    if (!newPasswordValid || !confirmPasswordValid) {
      setTouched({ newPassword: true, confirmPassword: true });
      return;
    }

    setIsLoading(true);

    try {
      let result;
      
      if (useDemoMode) {
        const { demoAuthService } = await import('../../services/authService');
        result = await demoAuthService.resetPassword(formData.email, formData.newPassword);
      } else {
        const apiResult = await authAPI.resetPassword(formData.email, formData.newPassword);
        result = { success: true, message: apiResult.message };
      }

      if (result.success) {
        onSuccess(result.message);
        onClose();
      } else {
        onError(result.message);
      }
    } catch (error) {
      onError(handleAPIError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!canResendOtp || isLoading) return;

    setIsLoading(true);

    try {
      let result;
      
      if (useDemoMode) {
        const { demoAuthService } = await import('../../services/authService');
        result = await demoAuthService.forgotPassword(formData.email);
      } else {
        const apiResult = await authAPI.forgotPassword(formData.email);
        result = { success: true, message: 'OTP resent successfully' };
      }

      if (result.success) {
        onSuccess(result.message);
        setOtpTimer(300); // Reset 5 minute timer
        setCanResendOtp(false);
        setFormData(prev => ({ ...prev, otp: '' }));
        setErrors(prev => ({ ...prev, otp: undefined }));
      } else {
        onError(result.message);
      }
    } catch (error) {
      onError(handleAPIError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const goBackToEmail = () => {
    if (!isLoading) {
      setCurrentStep('email');
      setOtpTimer(0);
      setCanResendOtp(false);
      setFormData(prev => ({ ...prev, otp: '', newPassword: '', confirmPassword: '' }));
      setErrors({});
      setTouched({});
    }
  };

  if (!isOpen) return null;

  const getStepTitle = () => {
    switch (currentStep) {
      case 'email':
        return 'Reset Password';
      case 'otp':
        return 'Enter Verification Code';
      case 'reset':
        return 'Create New Password';
      default:
        return 'Reset Password';
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'email':
        return (
          <form onSubmit={handleEmailSubmit} className={styles.form}>
            <p className={styles.stepDescription}>
              Enter your email address and we'll send you a verification code to reset your password.
            </p>
            
            <div className={styles.formGroup}>
              <label htmlFor="forgot-email" className={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                id="forgot-email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                className={`${styles.input} ${touched.email && errors.email ? styles.inputError : ''}`}
                placeholder="Enter your email address"
                disabled={isLoading}
                autoComplete="email"
                autoFocus
              />
              {touched.email && errors.email && (
                <span className={styles.errorText} role="alert" aria-live="polite">
                  {errors.email}
                </span>
              )}
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className={styles.loadingSpinner}>
                  <span className={styles.spinner}></span>
                  Sending Code...
                </span>
              ) : (
                'Send Verification Code'
              )}
            </button>
          </form>
        );

      case 'otp':
        return (
          <form onSubmit={handleOtpSubmit} className={styles.form}>
            <p className={styles.stepDescription}>
              We've sent a 6-digit verification code to{' '}
              <strong>{formData.email}</strong>. Enter the code below.
            </p>
            
            <div className={styles.formGroup}>
              <label htmlFor="forgot-otp" className={styles.label}>
                Verification Code
              </label>
              <input
                type="text"
                id="forgot-otp"
                name="otp"
                value={formData.otp}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                className={`${styles.input} ${styles.otpInput} ${touched.otp && errors.otp ? styles.inputError : ''}`}
                placeholder="Enter 6-digit code"
                disabled={isLoading}
                maxLength={6}
                autoComplete="one-time-code"
                autoFocus
              />
              {touched.otp && errors.otp && (
                <span className={styles.errorText} role="alert" aria-live="polite">
                  {errors.otp}
                </span>
              )}
            </div>

            {otpTimer > 0 && (
              <div className={styles.timerText}>
                Code expires in {formatTime(otpTimer)}
              </div>
            )}

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className={styles.loadingSpinner}>
                  <span className={styles.spinner}></span>
                  Verifying...
                </span>
              ) : (
                'Verify Code'
              )}
            </button>

            <div className={styles.resendSection}>
              <p>Didn't receive the code?</p>
              <button
                type="button"
                className={styles.linkButton}
                onClick={handleResendOtp}
                disabled={!canResendOtp || isLoading}
              >
                {canResendOtp ? 'Resend Code' : `Resend in ${formatTime(otpTimer)}`}
              </button>
            </div>

            <button
              type="button"
              className={styles.backButton}
              onClick={goBackToEmail}
              disabled={isLoading}
            >
              ← Back to Email
            </button>
          </form>
        );

      case 'reset':
        return (
          <form onSubmit={handlePasswordResetSubmit} className={styles.form}>
            <p className={styles.stepDescription}>
              Create a new password for your account.
            </p>
            
            <div className={styles.formGroup}>
              <label htmlFor="forgot-new-password" className={styles.label}>
                New Password
              </label>
              <input
                type="password"
                id="forgot-new-password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                className={`${styles.input} ${touched.newPassword && errors.newPassword ? styles.inputError : ''}`}
                placeholder="Enter new password"
                disabled={isLoading}
                autoComplete="new-password"
                autoFocus
              />
              {touched.newPassword && errors.newPassword && (
                <span className={styles.errorText} role="alert" aria-live="polite">
                  {errors.newPassword}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="forgot-confirm-password" className={styles.label}>
                Confirm New Password
              </label>
              <input
                type="password"
                id="forgot-confirm-password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                className={`${styles.input} ${touched.confirmPassword && errors.confirmPassword ? styles.inputError : ''}`}
                placeholder="Confirm new password"
                disabled={isLoading}
                autoComplete="new-password"
              />
              {touched.confirmPassword && errors.confirmPassword && (
                <span className={styles.errorText} role="alert" aria-live="polite">
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className={styles.loadingSpinner}>
                  <span className={styles.spinner}></span>
                  Resetting Password...
                </span>
              ) : (
                'Reset Password'
              )}
            </button>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={styles.modalContent} role="dialog" aria-labelledby="forgot-title" aria-modal="true">
        <div className={styles.modalHeader}>
          <h2 id="forgot-title" className={styles.modalTitle}>{getStepTitle()}</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
            disabled={isLoading}
          >
            ×
          </button>
        </div>

        <div className={styles.stepIndicator}>
          <div className={`${styles.step} ${currentStep === 'email' ? styles.active : ''} ${['otp', 'reset'].includes(currentStep) ? styles.completed : ''}`}>
            <div className={styles.stepNumber}>1</div>
            <div className={styles.stepLabel}>Email</div>
          </div>
          <div className={styles.stepLine}></div>
          <div className={`${styles.step} ${currentStep === 'otp' ? styles.active : ''} ${currentStep === 'reset' ? styles.completed : ''}`}>
            <div className={styles.stepNumber}>2</div>
            <div className={styles.stepLabel}>Verify</div>
          </div>
          <div className={styles.stepLine}></div>
          <div className={`${styles.step} ${currentStep === 'reset' ? styles.active : ''}`}>
            <div className={styles.stepNumber}>3</div>
            <div className={styles.stepLabel}>Reset</div>
          </div>
        </div>

        {renderStepContent()}
      </div>
    </div>
  );
};

export default ForgotPasswordModal;