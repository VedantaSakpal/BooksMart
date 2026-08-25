import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <main className="centered"><p>Restoring your session…</p></main>;
  return user ? children : <Navigate to="/login" replace />;
}
