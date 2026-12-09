import AuthForm from './AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  return <AuthForm key="login" title="Log in" submitLabel="Log in" onSubmit={login} linkTo="/signup" linkText="New here? Create a workspace" />;
}
