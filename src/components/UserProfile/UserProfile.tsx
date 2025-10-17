'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Button from '../Button/Button';
import styles from './UserProfile.module.scss';

interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  createdAt?: string;
  lastLogin?: string;
}

interface UserProfileProps {
  user: User;
  isEditable?: boolean;
  onUserUpdate?: (user: User) => void;
  onAvatarClick?: () => void;
  onLogout?: () => void;
}

interface ActivityLog {
  id: string;
  action: string;
  timestamp: Date;
  details: string;
}

const UserProfile: React.FC<UserProfileProps> = ({ 
  user, 
  isEditable = false, 
  onUserUpdate,
  onAvatarClick,
  onLogout
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>(user);
  const [lastActivity, setLastActivity] = useState<Date>(new Date());
  const [sessionTime, setSessionTime] = useState<number>(0);
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([]);
  const [isPasswordChanging, setIsPasswordChanging] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  // Auto-logout timer (30 minutes of inactivity)
  useEffect(() => {
    const handleActivity = () => {
      setLastActivity(new Date());
      logActivity('User Activity', 'Page interaction detected');
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    const inactivityTimer = setInterval(() => {
      const now = new Date();
      const timeDiff = now.getTime() - lastActivity.getTime();
      const thirtyMinutes = 30 * 60 * 1000; // 30 minutes

      if (timeDiff > thirtyMinutes && onLogout) {
        alert('Session expired due to inactivity. You will be logged out.');
        onLogout();
      }
    }, 60000); // Check every minute

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });
      clearInterval(inactivityTimer);
    };
  }, [lastActivity, onLogout]);

  // Session timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Activity logging function
  const logActivity = useCallback((action: string, details: string) => {
    const newActivity: ActivityLog = {
      id: Date.now().toString(),
      action,
      timestamp: new Date(),
      details
    };
    
    setActivityLog(prev => [newActivity, ...prev.slice(0, 9)]); // Keep last 10 activities
  }, []);

  // Password strength calculator
  const calculatePasswordStrength = (password: string): { score: number; feedback: string; color: string } => {
    if (!password) return { score: 0, feedback: 'Enter password', color: '#e5e5e5' };
    
    let score = 0;
    let feedback = '';
    
    // Length check
    if (password.length >= 8) score += 25;
    if (password.length >= 12) score += 15;
    
    // Character variety
    if (/[a-z]/.test(password)) score += 15;
    if (/[A-Z]/.test(password)) score += 15;
    if (/\d/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;
    
    // Determine feedback
    if (score < 25) {
      feedback = 'Very Weak';
      return { score, feedback, color: '#dc2626' };
    } else if (score < 50) {
      feedback = 'Weak';
      return { score, feedback, color: '#f59e0b' };
    } else if (score < 75) {
      feedback = 'Good';
      return { score, feedback, color: '#3b82f6' };
    } else {
      feedback = 'Strong';
      return { score, feedback, color: '#10b981' };
    }
  };

  // Format session time
  const formatSessionTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  // Calculate account age
  const getAccountAge = (): string => {
    if (!user.createdAt) return 'Unknown';
    
    const created = new Date(user.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day';
    if (diffDays < 30) return `${diffDays} days`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months`;
    return `${Math.floor(diffDays / 365)} years`;
  };

  // Event handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSave = () => {
    logActivity('Profile Updated', `User ${editedUser.name} updated their profile`);
    
    if (onUserUpdate) {
      onUserUpdate(editedUser);
    }
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditedUser(user); // Reset to original user data
    setIsEditing(false);
    logActivity('Edit Cancelled', 'Profile edit was cancelled');
  };

  const handlePasswordUpdate = () => {
    // Basic validation
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      alert('New password must be at least 8 characters long!');
      return;
    }

    // Here you would typically make an API call to update the password
    logActivity('Password Changed', 'User password was successfully updated');
    alert('Password updated successfully!');
    
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setIsPasswordChanging(false);
  };
  
  const handleAvatarClick = () => {
    logActivity('Avatar Clicked', 'User clicked on profile avatar');
    if (onAvatarClick) {
      onAvatarClick();
    }
  };

  const handleLogout = () => {
    logActivity('Logout', 'User logged out');
    if (onLogout) {
      onLogout();
    }
  };

  const passwordStrength = calculatePasswordStrength(passwordData.newPassword);
  
  return (
    <div className={styles.userProfile}>
      {/* Profile Header */}
      <div className={styles.header}>
        <div 
          className={styles.avatar} 
          onClick={handleAvatarClick}
          style={{ cursor: onAvatarClick ? 'pointer' : 'default' }}
        >
          {user.avatar ? (
            <Image 
              src={user.avatar} 
              alt={user.name} 
              width={80} 
              height={80}
              className={styles.avatarImage}
            />
          ) : (
            <div className={styles.avatarPlaceholder}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        
        <div className={styles.userInfo}>
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={editedUser.name}
              onChange={handleInputChange}
              className={styles.nameInput}
            />
          ) : (
            <h2 className={styles.name}>{user.name}</h2>
          )}
          
          {isEditing ? (
            <input
              type="email"
              name="email"
              value={editedUser.email}
              onChange={handleInputChange}
              className={styles.emailInput}
            />
          ) : (
            <p className={styles.email}>{user.email}</p>
          )}
        </div>
        
        <div className={styles.actions}>
          {onLogout && (
            <Button variant="danger" size="small" onClick={handleLogout}>
              Logout
            </Button>
          )}
        </div>
      </div>

      {/* Statistics Section */}
      <div className={styles.statsSection}>
        <div className={styles.statCard}>
          <h4>Account Age</h4>
          <p>{getAccountAge()}</p>
        </div>
        <div className={styles.statCard}>
          <h4>Session Time</h4>
          <p>{formatSessionTime(sessionTime)}</p>
        </div>
        <div className={styles.statCard}>
          <h4>Last Active</h4>
          <p>{lastActivity.toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Profile Details */}
      <div className={styles.details}>
        <div className={styles.section}>
          <h3>Personal Information</h3>
          
          <div className={styles.field}>
            <label>Location:</label>
            {isEditing ? (
              <input
                type="text"
                name="location"
                value={editedUser.location || ''}
                onChange={handleInputChange}
                placeholder="Enter location"
                className={styles.input}
              />
            ) : (
              <span>{user.location || 'Not specified'}</span>
            )}
          </div>
          
          <div className={styles.field}>
            <label>Bio:</label>
            {isEditing ? (
              <textarea
                name="bio"
                value={editedUser.bio || ''}
                onChange={handleInputChange}
                placeholder="Tell us about yourself..."
                className={styles.textarea}
                rows={3}
              />
            ) : (
              <p>{user.bio || 'No bio available'}</p>
            )}
          </div>

          {isEditable && (
            <div className={styles.editActions}>
              {isEditing ? (
                <>
                  <Button variant="success" size="small" onClick={handleSave}>
                    Save Changes
                  </Button>
                  <Button variant="secondary" size="small" onClick={handleCancel}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button variant="primary" size="small" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Password Change Section */}
        <div className={styles.section}>
          <h3>Security Settings</h3>
          
          {!isPasswordChanging ? (
            <Button 
              variant="secondary" 
              size="small" 
              onClick={() => setIsPasswordChanging(true)}
            >
              Change Password
            </Button>
          ) : (
            <div className={styles.passwordSection}>
              <div className={styles.field}>
                <label>Current Password:</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className={styles.input}
                />
              </div>
              
              <div className={styles.field}>
                <label>New Password:</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  className={styles.input}
                />
                {passwordData.newPassword && (
                  <div className={styles.passwordStrength}>
                    <div 
                      className={styles.strengthBar}
                      style={{ 
                        width: `${passwordStrength.score}%`,
                        backgroundColor: passwordStrength.color 
                      }}
                    ></div>
                    <span style={{ color: passwordStrength.color }}>
                      {passwordStrength.feedback}
                    </span>
                  </div>
                )}
              </div>
              
              <div className={styles.field}>
                <label>Confirm New Password:</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  className={styles.input}
                />
              </div>
              
              <div className={styles.passwordActions}>
                <Button variant="success" size="small" onClick={handlePasswordUpdate}>
                  Update Password
                </Button>
                <Button 
                  variant="secondary" 
                  size="small" 
                  onClick={() => setIsPasswordChanging(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Activity Log Section */}
        <div className={styles.section}>
          <h3>Recent Activity</h3>
          <div className={styles.activityLog}>
            {activityLog.length === 0 ? (
              <p>No recent activity</p>
            ) : (
              activityLog.map(activity => (
                <div key={activity.id} className={styles.activityItem}>
                  <div className={styles.activityHeader}>
                    <strong>{activity.action}</strong>
                    <span className={styles.timestamp}>
                      {activity.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <p className={styles.activityDetails}>{activity.details}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;