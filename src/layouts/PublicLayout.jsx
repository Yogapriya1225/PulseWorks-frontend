import { Navigate, Outlet, useLocation } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import SystemBanner from '../components/SystemBanner.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const TEAM_BADGES = [
  { initials: 'JD', tone: 'slate' },
  { initials: 'AK', tone: 'indigo' },
  { initials: 'MS', tone: 'teal' },
  { initials: '+8', tone: 'muted' },
];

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
      <header className="public-header">
        <BrandMark />
        <SystemBanner />
      </header>
      <main className="auth-shell">
        <section className="hero-copy" aria-label="PulseWorks overview">
          <p className="hero-eyebrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z" />
              <path d="M9.5 12l1.8 1.8 3.5-3.6" />
            </svg>
            <span>YOUR WORKSPACE, IN SYNC</span>
          </p>
          <h1 className="hero-title">
            Make work flow.
            <span>Make progress.</span>
          </h1>
          <p className="hero-subtitle">
            One calm place to organize tasks, align your team, and move meaningful work forward.
          </p>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              {TEAM_BADGES.map((badge) => (
                <span key={badge.initials} className={`stack-chip stack-${badge.tone}`}>
                  {badge.initials}
                </span>
              ))}
            </div>
            <span className="hero-proof-label">Built for focused teams</span>
          </div>
        </section>
        <div className="auth-slot">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
