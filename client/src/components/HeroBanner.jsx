import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

export default function HeroBanner({ joinLink }) {
  return <section className="hero-banner"><div className="hero-sun" /><div className="section hero-content"><div className="hero-copy-wrap"><p className="eyebrow hero-eyebrow">THE STUDENT BOOK MARKETPLACE</p><h1>Your next great<br /><em>read</em> is waiting.</h1><p>Buy and sell books with students around you. Better for your budget, better for the planet.</p><SearchBar /><div className="hero-actions"><Link to={joinLink} className="button button-dark">Start browsing <span>→</span></Link><a href="#how-it-works" className="watch-link"><span className="play-icon">▶</span> How BooksMart works</a></div></div><div className="hero-books" aria-hidden="true"><div className="book-stack-shadow" /><div className="hero-book hero-book-back"><span>THE<br />CLASSICS</span></div><div className="hero-book hero-book-mid"><span>IDEAS<br />THAT<br />MATTER</span></div><div className="hero-book hero-book-front"><small>STUDENT<br />EDITION</small><strong>THE<br />GREAT<br />GATSBY</strong><i>F. SCOTT FITZGERALD</i></div><div className="price-chip"><small>FROM</small><strong>₹99</strong><span>for students</span></div></div></div></section>;
}
