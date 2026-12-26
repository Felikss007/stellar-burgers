import { useSelector } from '@/services/store';
import { selectIsAuthChecked, selectUser } from '@/services/user/userSlice';
import { Navigate, useLocation } from 'react-router-dom';

import { Preloader } from '../ui';

import type { ReactNode } from 'react';

export const ProtectedRoute = ({
  children,
  onlyUnAuth = false,
}: {
  children: ReactNode;
  onlyUnAuth?: boolean;
}): React.JSX.Element => {
  const user = useSelector(selectUser);
  const isAuthChecked = useSelector(selectIsAuthChecked);
  const location = useLocation();

  if (!isAuthChecked) {
    return <Preloader />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (onlyUnAuth && user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
