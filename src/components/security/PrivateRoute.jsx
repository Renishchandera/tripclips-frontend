// components/security/PrivateRoute.jsx
import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Loader2 } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../hooks/redux';
import { verifyAuth } from '../../store/slices/authSlice';

export default function PrivateRoute({ children }) {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { isAuthenticated, isLoading, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Only verify auth if we have a token but no user data
   //console.log(localStorage.getItem('token'), user)
    if (!user) {
      dispatch(verifyAuth());
    }
  }, [dispatch, user]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}