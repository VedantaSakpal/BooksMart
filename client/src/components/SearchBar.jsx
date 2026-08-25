import React, { useState } from 'react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  function search(event) { event.preventDefault(); document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' }); }
  return <form className="search-bar" onSubmit={search}><span className="search-icon">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, author, or course" aria-label="Search books" /><button type="submit">Search</button></form>;
}
