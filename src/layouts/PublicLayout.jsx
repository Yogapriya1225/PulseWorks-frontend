import { Navigate, Outlet, useLocation } from 'react-router-dom';
import SystemBanner from '../components/SystemBanner.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function PublicLayout() {
  const { user, loading } = useAuth();
  const { state } = useLocation();

  if (loading) return <p className="center-note">Loading…</p>;
  // Also handles the redirect after login/signup, back to the originally requested page.
  if (user) {
    const from = state?.from;
    return <Navigate to={from ? `${from.pathname}${from.search}${from.hash}` : '/tasks'} replace />;
  }
  return (
    <div className="public">
      <SystemBanner />
      <main className="auth-center">
        <Outlet />
      </main>
    </div>
  );
}
