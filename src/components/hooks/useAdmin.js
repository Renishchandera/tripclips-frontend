// hooks/useAdmin.js
import { useState, useEffect, useCallback } from 'react';

export const useAdmin = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  const checkAdminStatus = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }

      const response = await fetch('/api/users/profile', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setIsAdmin(userData.role === 'admin');
        localStorage.setItem('userData', JSON.stringify(userData));
      } else {
        throw new Error('Failed to fetch user profile');
      }
    } catch (error) {
      console.error('Admin status check failed:', error);
      setIsAdmin(false);
      // Don't clear tokens here as it might be a network error
    } finally {
      setIsLoading(false);
    }
  }, []);

  const quickAdminCheck = useCallback(() => {
    // Quick check without API call for initial render
    const userData = localStorage.getItem('userData');
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        return parsed.role === 'admin';
      } catch {
        return false;
      }
    }
    return false;
  }, []);

  useEffect(() => {
    // Set initial state from localStorage for immediate UI update
    setIsAdmin(quickAdminCheck());
    
    // Then verify with server
    checkAdminStatus();
  }, [checkAdminStatus, quickAdminCheck]);

  const refreshAdminStatus = useCallback(() => {
    setIsLoading(true);
    return checkAdminStatus();
  }, [checkAdminStatus]);

  return {
    isAdmin,
    isLoading,
    user,
    refreshAdminStatus
  };
};