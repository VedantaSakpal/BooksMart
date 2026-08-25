import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../api';
import BookCard from '../components/BookCard';

export default function MyListingsPage() {
  const location = useLocation(); const [books, setBooks] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { api('/books/mine').then((data) => setBooks(data.books)).catch((requestError) => setError(requestError.message)).finally(() => setLoading(false)); }, []);
  return <main className="my-listings-page"><section className="section"><p className="eyebrow">SELLER DASHBOARD</p><div className="listings-heading"><div><h1>My listings</h1><p>Books you have shared with the BookSmart community.</p></div><Link to="/sell" className="button button-dark">List another book <span>→</span></Link></div>{location.state?.success && <p className="listing-success">{location.state.success}</p>}{loading ? <p>Loading your listings…</p> : error ? <div className="books-empty"><h2>We can’t load your listings.</h2><p>{error}</p></div> : books.length ? <div className="book-grid browse-grid listings-grid">{books.map((book) => <BookCard key={book._id} {...book} color={book.coverColor} />)}</div> : <div className="empty-listings"><span>+</span><h2>Your shelf is ready.</h2><p>Your first listing can help another student find exactly what they need.</p><Link to="/sell" className="button button-dark">List your first book</Link></div>}</section></main>;
}
