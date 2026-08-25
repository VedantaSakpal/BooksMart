import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return <footer className="site-footer"><div className="section footer-grid"><div><Link className="brand footer-brand" to="/">Books<span>Mart</span></Link><p>Good books deserve another chapter.</p><div className="socials"><a href="#instagram" aria-label="Instagram">◎</a><a href="#linkedin" aria-label="LinkedIn">in</a><a href="#twitter" aria-label="Twitter">𝕏</a></div></div><div><h4>Explore</h4><a href="#categories">Categories</a><a href="#featured">Featured books</a><a href="#trending">Trending now</a></div><div><h4>For students</h4><Link to="/signup">Buy books</Link><Link to="/signup">Sell books</Link><a href="#how-it-works">How it works</a></div><div><h4>Stay in the loop</h4><p>Fresh finds and campus news, once a week.</p><form className="newsletter"><input placeholder="Your email address" aria-label="Email address" /><button aria-label="Subscribe">→</button></form></div></div><div className="section footer-bottom"><span>© 2026 BooksMart. Made for students.</span><div><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div></div></footer>;
}
