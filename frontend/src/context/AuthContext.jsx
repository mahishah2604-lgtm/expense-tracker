import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { setAuthToken } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  const persistSession = (payload, remember = true) => {
    setToken(payload.token);
    setUser(payload.user);
    if (remember) {
      localStorage.setItem('token', payload.token);
      localStorage.setItem('user', JSON.stringify(payload.user));
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  const login = async (credentials, remember) => {
    const { data } = await api.post('/auth/login', credentials);
    persistSession(data, remember);
    return data;
  };

  const register = async (form) => {
    const { data } = await api.post('/auth/register', form);
    persistSession(data, true);
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const value = useMemo(() => ({ token, user, setUser, login, register, logout }), [token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
