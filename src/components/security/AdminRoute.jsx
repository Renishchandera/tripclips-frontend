// components/security/AdminRoute.jsx
import { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Loader2 } from 'lucide-react';

export default function AdminRoute({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }

      // Verify token and get user data with role
      const response = await fetch('/api/users/profile', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setIsAdmin(userData.role === 'admin');
      } else {
        // Token might be invalid, clear it
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
        setIsAdmin(false);
      }
    } catch (error) {
      console.error('Admin check failed:', error);
      setIsAdmin(false);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    // Redirect to login or home page with return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}