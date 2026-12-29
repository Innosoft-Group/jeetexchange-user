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
    // Keep `?mode=register&refCode=...` from referral links so the sign-up form can pre-fill the code
    const isReferralLink = new URLSearchParams(location.search).get('mode') === 'register';

    return (
      <Navigate
        to={{ pathname: '/login', search: isReferralLink ? location.search : '' }}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
