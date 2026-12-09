import AuthForm from './AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  return (
    <AuthForm
      key="login"
      eyebrow="WELCOME BACK"
      title="Sign in to your workspace"
      subtitle="Pick up where you left off. Your team is waiting."
      submitLabel="Sign in"
      passwordHint="Secure sign in"
      onSubmit={login}
      linkPrefix="New to PulseWorks?"
      linkTo="/signup"
      linkText="Create an account"
    />
  );
}
