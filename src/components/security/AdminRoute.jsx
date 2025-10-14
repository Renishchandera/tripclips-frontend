// components/security/AdminRoute.jsx
import { Navigate, useLocation } from 'react-router';
import { Loader2 } from 'lucide-react';
import { useAppSelector } from '../hooks/redux';

export default function AdminRoute({ children }) {
  const location = useLocation();
  const { isAuthenticated, isLoading, user } = useAppSelector((state) => state.auth);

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

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user?.role !== 'admin') {
    // Redirect to home page or access denied page
    return <Navigate to="/" replace />;
  }

  return children;
}