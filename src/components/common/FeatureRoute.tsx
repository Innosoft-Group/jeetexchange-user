import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useIsDemoUser, useIsSelfRegistered, useUserCreatedBy } from '@/hooks/redux';

interface FeatureRouteProps {
  feature: 'registration' | 'deposit' | 'withdrawal';
  children: ReactNode;
}

export function FeatureRoute({ feature, children }: FeatureRouteProps) {
  const isDemoUser = useIsDemoUser();
  const isSelfRegistered = useIsSelfRegistered();
  const userCreatedBy = useUserCreatedBy();

  if ((feature === 'deposit' || feature === 'withdrawal') && isDemoUser) {
    return <Navigate to="/" replace />;
  }

  const bypassesSelection =
    (feature === 'deposit' || feature === 'withdrawal') &&
    !(isSelfRegistered || userCreatedBy === 'OWNER');

  if (!bypassesSelection) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
