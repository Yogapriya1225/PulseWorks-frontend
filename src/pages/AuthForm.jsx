import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button.jsx';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthForm({
  eyebrow,
  title,
  subtitle,
  submitLabel,
  passwordHint,
  onSubmit,
  linkPrefix,
  linkTo,
  linkText,
  minPassword = 1,
}) {
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!emailPattern.test(email)) return setEmailError('Enter a valid email address');
    setEmailError('');
    if (password.length < minPassword) {
      return setError(minPassword > 1 ? `Password must be at least ${minPassword} characters` : 'Enter your password');
    }
    setBusy(true);
    try {
      await onSubmit({ email, password });
    } catch (err) {
      setError(err.status === 401 ? 'Invalid email or password' : err.message);
      setBusy(false);
    }
  }

  return (
    <form className="card auth-card" onSubmit={submit} noValidate>
      {eyebrow && <p className="auth-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {subtitle && <p className="auth-subtitle">{subtitle}</p>}
      {error && <div className="error-banner" role="alert">{error}</div>}

      <label className="field">
        <span>Email address</span>
        <div className="input-shell">
          <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M4 7l8 6 8-6" />
          </svg>
          <input
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!emailError}
          />
        </div>
        {emailError && <small className="field-error">{emailError}</small>}
      </label>

      <label className="field">
        <span className="field-header">
          <span>Password</span>
          {passwordHint && <small className="field-hint">{passwordHint}</small>}
        </span>
        <div className="input-shell">
          <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <input
            type={showPassword ? 'text' : 'password'}
            autoComplete={minPassword > 1 ? 'new-password' : 'current-password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="password-toggle"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((visible) => !visible)}
          >
            {showPassword ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                <path d="M9.9 5.1A10.4 10.4 0 0 1 12 4.9c5.2 0 9.3 3.7 10 7.1a9.8 9.8 0 0 1-3 4.8" />
                <path d="M6.6 6.6A9.8 9.8 0 0 0 2 12c.7 3.4 4.8 7.1 10 7.1 1.6 0 3.1-.3 4.4-.9" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
      </label>

      <Button type="submit" className="block auth-submit" disabled={busy}>
        <span>{submitLabel}</span>
        <span aria-hidden="true">→</span>
      </Button>

      <p className="auth-switch">
        {linkPrefix}{' '}
        <Link to={linkTo} state={state}>
          {linkText} <span aria-hidden="true">→</span>
        </Link>
      </p>

      <div className="auth-security">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <span>Your data is encrypted and securely stored</span>
      </div>
    </form>
  );
}
