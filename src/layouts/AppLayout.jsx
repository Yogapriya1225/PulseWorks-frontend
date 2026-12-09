import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import SystemBanner from '../components/SystemBanner.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = ['Tasks', 'Analytics', 'Settings', ...(user.role === 'admin' ? ['Admin'] : [])];

  async function signOut() {
    try {
      await logout();
      navigate('/login', { replace: true, state: null });
    } catch (err) {
      window.alert(err.message);
    }
  }

  return (
    <div className="shell">
      <SystemBanner />
      <header className="navbar">
        <span className="brand">PulseWorks AI</span>
        <input type="search" className="search" placeholder="Search" aria-label="Global search" />
        <details className="profile">
          <summary className="avatar" title={user.email}>{user.email[0].toUpperCase()}</summary>
          <div className="card menu">
            <span>{user.email}</span>
            <small className="muted">{user.role}</small>
            <button type="button" className="btn btn-secondary" onClick={signOut}>Log out</button>
          </div>
        </details>
      </header>
      <div className="body">
        <nav className="sidebar">
          {links.map((name) => (
            <NavLink key={name} to={`/${name.toLowerCase()}`}>{name}</NavLink>
          ))}
        </nav>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
