import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/redux';

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Referral links (`?mode=register&refCode=...`) go to sign up, which pre-fills the code
    const isReferralLink = new URLSearchParams(location.search).get('mode') === 'register';

    return (
      <Navigate
        to={isReferralLink ? { pathname: '/signup', search: location.search } : '/login'}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
