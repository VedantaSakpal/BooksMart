import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">Books<span>Mart</span></Link>
      <nav>
        <NavLink to="/books">Browse books</NavLink>
        <NavLink to="/sell">Sell a book</NavLink>
        {user ? (
          <>
            <NavLink to="/dashboard">My account</NavLink>
            <NavLink to="/my-listings">My listings</NavLink>
            <NavLink to="/cart">Cart</NavLink>
            <button className="link-button" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <Link className="nav-cta" to="/signup">Join BooksMart</Link>
          </>
        )}
      </nav>
    </header>
  );
}
