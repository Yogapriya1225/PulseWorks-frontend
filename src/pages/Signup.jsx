import AuthForm from './AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup } = useAuth();
  return (
    <AuthForm
      key="signup"
      eyebrow="GET STARTED"
      title="Create your workspace"
      subtitle="Set up your account and start organizing work with your team."
      submitLabel="Create account"
      passwordHint="Min. 8 characters"
      onSubmit={signup}
      minPassword={8}
      linkPrefix="Already have an account?"
      linkTo="/login"
      linkText="Sign in"
    />
  );
}
