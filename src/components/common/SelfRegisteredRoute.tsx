import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import PageLoader from '@/components/PageLoader';
import { useAppSelector, useCanDepositWithdraw } from '@/hooks/redux';
import { useGetUserProfileQuery } from '@/store/api/userApi';

interface SelfRegisteredRouteProps {
  children: ReactNode;
}

/** Deposit and withdraw pages are only for users who signed up themselves. */
export function SelfRegisteredRoute({ children }: SelfRegisteredRouteProps) {
  const hasProfile = useAppSelector((state) => state.user.profile !== null);
  const canDepositWithdraw = useCanDepositWithdraw();
  const { isFetching } = useGetUserProfileQuery();

  // After a page refresh the profile is not loaded yet, so wait before deciding
  if (!hasProfile && isFetching) {
    return <PageLoader />;
  }

  if (!canDepositWithdraw) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
