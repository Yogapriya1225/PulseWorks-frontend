import { createContext, useContext, useEffect, useState } from 'react';
import * as auth from '../services/authService.js';
import { setAuthToken, setUnauthorizedHandler } from '../services/http.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setAuthToken(null);
      setUser(null);
    });
    auth.me()
      .then((d) => setUser(d.user))
      .catch(() => {
        setAuthToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = {
    user,
    loading,
    login: async (credentials) => {
      const data = await auth.login(credentials);
      setAuthToken(data.token);
      setUser(data.user);
    },
    signup: async (credentials) => {
      const data = await auth.signup(credentials);
      setAuthToken(data.token);
      setUser(data.user);
    },
    logout: async () => {
      // The session cookie is HTTP-only, so the server has to clear it.
      try {
        await auth.logout();
      } catch (err) {
        if (err.status !== 401) throw err;
      }
      setAuthToken(null);
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
