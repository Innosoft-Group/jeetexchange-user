import { useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAppSelector } from './redux';

/**
 * Referral links are shared as `?mode=register&refCode=...`. On first load:
 * - If the visitor isn't already logged in, this sends them to the sign-up
 *   page, where useRegister pre-fills the referral code from the query string.
 * - If the visitor is already logged in, the params are irrelevant, so they're
 *   stripped from the URL instead of leaving a dead `?mode=register&refCode=...`
 *   in the address bar.
 */
export function useReferralRedirect() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    if (searchParams.get('mode') !== 'register') return;

    if (isAuthenticated) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('mode');
      nextParams.delete('refCode');
      setSearchParams(nextParams, { replace: true });
    } else if (pathname !== '/signup') {
      navigate({ pathname: '/signup', search }, { replace: true });
    }
    // Only ever check once, on initial load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
