// hooks/useAdmin.js
import { useMemo } from 'react';
import { useAppSelector } from '../hooks/redux'; // Adjust path to your store hooks

export const useAdmin = () => {
  // 1. Grab auth state from Redux
  const { user, isLoading, isAuthenticated } = useAppSelector((state) => state.auth);

  // 2. Use useMemo to prevent unnecessary re-calculations
  const isAdmin = useMemo(() => {
    return isAuthenticated && user?.role === 'admin';
  }, [user, isAuthenticated]);

  return {
    isAdmin,
    isLoading, // This refers to the verifyAuth loading state
    user
  };
};