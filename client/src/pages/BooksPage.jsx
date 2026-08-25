import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth/AuthContext';
import BookCard from '../components/BookCard';

const categories = ['All', 'Engineering', 'Business', 'Design', 'Medicine'];
const conditions = ['All', 'New', 'Like New', 'Good', 'Fair'];
const priceRanges = [{ label: 'Any price', min: '', max: '' }, { label: 'Under ₹300', min: '', max: 300 }, { label: '₹300 – ₹600', min: 300, max: 600 }, { label: 'Over ₹600', min: 600, max: '' }];

export default function BooksPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [filters, setFilters] = useState({ search: '', category: 'All', condition: 'All', price: 0, sort: 'newest' });
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [cartMessage, setCartMessage] = useState('');
  const [addingId, setAddingId] = useState('');
  const range = priceRanges[filters.price];

  const requestPath = useMemo(() => {
    const params = new URLSearchParams({ page: '1', limit: '8', sort: filters.sort });
    if (filters.search.trim()) params.set('search', filters.search.trim());
    if (filters.category !== 'All') params.set('category', filters.category);
    if (filters.condition !== 'All') params.set('condition', filters.condition);
    if (range.min) params.set('minPrice', range.min);
    if (range.max) params.set('maxPrice', range.max);
    return `/books?${params}`;
  }, [filters, range.max, range.min]);

  useEffect(() => {
    let ignore = false;
    setLoading(true); setError(''); setPage(1);
    api(requestPath).then((data) => {
      if (!ignore) { setBooks(data.books); setTotal(data.total); setPages(data.pages); }
    }).catch((requestError) => { if (!ignore) { setBooks([]); setError(requestError.message); } }).finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [requestPath]);

  function setFilter(name, value) { setFilters((current) => ({ ...current, [name]: value })); }
  function clearFilters() { setFilters({ search: '', category: 'All', condition: 'All', price: 0, sort: 'newest' }); }
  async function loadMore() {
    const nextPage = page + 1; setLoadingMore(true);
    try { const data = await api(`${requestPath}&page=${nextPage}`); setBooks((current) => [...current, ...data.books]); setPage(nextPage); }
    catch (requestError) { setError(requestError.message); } finally { setLoadingMore(false); }
  }
  async function addToCart(bookId) {
    if (!user) { navigate('/login', { state: { from: { pathname: '/books' } } }); return; }
    setAddingId(bookId); setCartMessage('');
    try { const data = await api(`/books/${bookId}/cart`, { method: 'POST' }); setCartMessage(data.message); }
    catch (requestError) { setCartMessage(requestError.message); } finally { setAddingId(''); }
  }
  const activeFilters = [filters.category !== 'All' && filters.category, filters.condition !== 'All' && filters.condition, filters.price !== 0 && priceRanges[filters.price].label].filter(Boolean);

  return <main className="browse-page"><section className="browse-heading"><div className="section"><p className="eyebrow">CAMPUS MARKETPLACE</p><h1>Browse books</h1><p>Find the books you need, at prices made for students.</p></div></section><section className="section browse-shell">
    <aside className="filter-sidebar"><div className="filter-title"><h2>Filters</h2><button onClick={clearFilters}>Clear all</button></div><fieldset><legend>Category</legend>{categories.map((item) => <label key={item}><input type="radio" checked={filters.category === item} onChange={() => setFilter('category', item)} />{item}</label>)}</fieldset><fieldset><legend>Price range</legend>{priceRanges.map((item, index) => <label key={item.label}><input type="radio" checked={filters.price === index} onChange={() => setFilter('price', index)} />{item.label}</label>)}</fieldset><fieldset><legend>Condition</legend>{conditions.map((item) => <label key={item}><input type="radio" checked={filters.condition === item} onChange={() => setFilter('condition', item)} />{item}</label>)}</fieldset></aside>
    <div className="browse-results"><div className="browse-toolbar"><form className="browse-search" onSubmit={(event) => event.preventDefault()}><span>⌕</span><input value={filters.search} onChange={(event) => setFilter('search', event.target.value)} placeholder="Search title, author, or course" /><button type="submit">Search</button></form><label className="sort-select">Sort by <select value={filters.sort} onChange={(event) => setFilter('sort', event.target.value)}><option value="newest">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="title">Title: A to Z</option></select></label></div>
      <div className="results-info"><span>{loading ? 'Searching inventory…' : `${total} book${total === 1 ? '' : 's'} found`}</span><div className="filter-chips">{activeFilters.map((chip) => <span key={chip}>{chip}</span>)}</div></div>
      {cartMessage && <p className="cart-toast" role="status">{cartMessage}</p>}
      {error ? <div className="books-empty"><h2>We can’t load books right now.</h2><p>{error}</p><button className="button button-dark" onClick={() => setFilters({ ...filters })}>Try again</button></div> : loading ? <div className="book-grid browse-grid">{Array.from({ length: 8 }).map((_, index) => <div className="book-skeleton" key={index} />)}</div> : books.length ? <><div className="book-grid browse-grid">{books.map((book) => <BookCard key={book._id} {...book} color={book.coverColor} onAddToCart={addToCart} adding={addingId === book._id} />)}</div>{page < pages && <div className="load-more"><button className="button button-dark" disabled={loadingMore} onClick={loadMore}>{loadingMore ? 'Loading…' : 'Load more books'}</button></div>}</> : <div className="books-empty"><h2>No books match those filters.</h2><p>Try removing a filter or searching for another title.</p><button className="button button-dark" onClick={clearFilters}>Show all books</button></div>}
    </div>
  </section></main>;
}
