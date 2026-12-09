import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function getDisplayName(email) {
  return email
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function signOut() {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <>
      <h1>Settings</h1>
      <section className="card settings-card" aria-label="Account settings">
        <dl className="settings-details">
          <div>
            <dt>Name</dt>
            <dd>{getDisplayName(user.email)}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{user.role}</dd>
          </div>
        </dl>
        <Button variant="secondary" onClick={signOut}>Log out</Button>
      </section>
    </>
  );
}
