import React from 'react';
import { useAuth } from '../auth/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  return (
    <main className="dashboard">
      <p className="eyebrow">YOUR BOOKSMART ACCOUNT</p>
      <h1>Hello, {user.name}.</h1>
      <p>You’re signed in as <strong>{user.email}</strong>. Listings, search, and buying features will appear here in the next phase.</p>
      <div className="account-panel"><span>Account role</span><strong>{user.role}</strong></div>
    </main>
  );
}
