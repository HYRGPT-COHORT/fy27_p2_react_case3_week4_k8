import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function hasAdminRole(user) {
  const role = typeof user?.role === 'string' ? user.role : '';
  return role.trim().toLowerCase() === 'admin';
}

export function AdminRoute() {
  const { token, user, isLoadingSession } = useAuth();
  const location = useLocation();

  if (isLoadingSession) {
    return (
      <main className="state-card" role="status" aria-live="polite">
        Loading session...
      </main>
    );
  }

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
          },
        }}
      />
    );
  }

  if (!hasAdminRole(user)) {
    return <Navigate to="/products" replace />;
  }

  return <Outlet />;
}
