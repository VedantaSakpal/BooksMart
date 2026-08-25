import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth/AuthContext';

export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { completeAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payload = isSignup ? form : { email: form.email, password: form.password };
      const result = await api(`/auth/${isSignup ? 'signup' : 'login'}`, { method: 'POST', body: JSON.stringify(payload) });
      completeAuth(result);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">WELCOME TO BOOKSMART</p>
        <h1>{isSignup ? 'Start saving on books.' : 'Welcome back.'}</h1>
        <p className="muted">{isSignup ? 'Create an account to join your campus marketplace.' : 'Log in to continue to your account.'}</p>
        <form onSubmit={handleSubmit}>
          {isSignup && <label>Name<input name="name" value={form.name} onChange={updateField} minLength="2" required autoComplete="name" /></label>}
          <label>Email<input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={updateField} minLength="6" required autoComplete={isSignup ? 'new-password' : 'current-password'} /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button full-width" disabled={submitting}>{submitting ? 'Please wait…' : isSignup ? 'Create account' : 'Log in'}</button>
        </form>
        <p className="switch-auth">{isSignup ? 'Already have an account?' : 'New to BooksMart?'} <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create one'}</Link></p>
      </section>
    </main>
  );
}
