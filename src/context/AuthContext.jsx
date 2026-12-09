import { createContext, useContext, useEffect, useState } from 'react';
import * as auth from '../services/authService.js';
import { setUnauthorizedHandler } from '../services/http.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUnauthorizedHandler(() => setUser(null));
    auth.me()
      .then((d) => setUser(d.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const value = {
    user,
    loading,
    login: async (credentials) => setUser((await auth.login(credentials)).user),
    signup: async (credentials) => setUser((await auth.signup(credentials)).user),
    logout: async () => {
      // The session cookie is HTTP-only, so the server has to clear it.
      try {
        await auth.logout();
      } catch (err) {
        if (err.status !== 401) throw err;
      }
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
