import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      if (!localStorage.getItem('booksmart_token')) {
        setLoading(false);
        return;
      }
      try {
        const { user: savedUser } = await api('/auth/me');
        setUser(savedUser);
      } catch {
        localStorage.removeItem('booksmart_token');
      } finally {
        setLoading(false);
      }
    }
    restoreSession();
  }, []);

  function completeAuth({ token, user: authenticatedUser }) {
    localStorage.setItem('booksmart_token', token);
    setUser(authenticatedUser);
  }

  function logout() {
    localStorage.removeItem('booksmart_token');
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, completeAuth, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
