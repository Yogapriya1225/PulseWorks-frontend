import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthForm({ title, submitLabel, onSubmit, linkTo, linkText, minPassword = 1 }) {
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    } catch (error) {
      setError(error.status === 401 ? 'Invalid email or password' : error.message);
      setBusy(false);
    }
  }

  return (
    <form className="card auth-card" onSubmit={submit} noValidate>
      <h1>{title}</h1>
      {error && <div className="error-banner" role="alert">{error}</div>}
      <Input label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={emailError} />
      <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <Button type="submit" className="block" disabled={busy}>{submitLabel}</Button>
      <Link to={linkTo} state={state}>{linkText}</Link>
    </form>
  );
}
