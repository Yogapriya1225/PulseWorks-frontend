import AuthForm from './AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup } = useAuth();
  return (
    <AuthForm key="signup" title="Create a workspace" submitLabel="Sign up" onSubmit={signup} minPassword={8} linkTo="/login" linkText="Already have an account? Log in" />
  );
}
