import React, { useState } from 'react';

function formatPrice(value) {
  return typeof value === 'number' ? `₹${value.toLocaleString('en-IN')}` : value;
}

export default function BookCard({ _id, title, author, price, originalPrice, condition, color = 'teal', label, coverImage, onAddToCart, adding }) {
  const [saved, setSaved] = useState(false);
  const discount = originalPrice && price ? Math.round((1 - price / originalPrice) * 100) : null;
  return <article className="book-card">
    <div className={`cover ${color} ${coverImage ? 'with-image' : ''}`}>
      {coverImage && <img src={coverImage} alt={`Cover of ${title}`} loading="lazy" />}
      <span className="cover-label">{label || condition}</span>
      {!coverImage && <><div className="cover-title">{title}</div><div className="cover-author">{author}</div><span className="cover-orb" /></>}
      <button className={`heart-button book-heart ${saved ? 'saved' : ''}`} onClick={() => setSaved(!saved)} aria-label={`${saved ? 'Remove' : 'Save'} ${title}`}>{saved ? '♥' : '♡'}</button>
    </div>
    <div className="book-details"><div><h3>{title}</h3><p>{author}</p></div></div>
    <div className="book-meta book-prices"><span className={`condition-badge ${condition?.toLowerCase().replace(' ', '-')}`}>{condition}</span><div><strong>{formatPrice(price)}</strong>{originalPrice && <del>{formatPrice(originalPrice)}</del>}</div></div>
    {discount && <span className="discount-note">Save {discount}%</span>}
    {onAddToCart && <button className="add-cart-button" onClick={() => onAddToCart(_id)} disabled={adding}>{adding ? 'Adding…' : 'Add to cart'}</button>}
  </article>;
}
