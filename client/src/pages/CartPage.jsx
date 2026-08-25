import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

const formatPrice = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

export default function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [error, setError] = useState('');
  const [busyBook, setBusyBook] = useState('');

  async function loadCart() {
    setError('');
    try { setCart(await api('/cart')); } catch (requestError) { setError(requestError.message); }
  }
  useEffect(() => { loadCart(); }, []);
  async function updateQuantity(bookId, quantity) {
    setBusyBook(bookId); setError('');
    try { setCart(await api(`/cart/${bookId}`, { method: 'PATCH', body: JSON.stringify({ quantity }) })); }
    catch (requestError) { setError(requestError.message); } finally { setBusyBook(''); }
  }
  async function removeItem(bookId) {
    setBusyBook(bookId); setError('');
    try { setCart(await api(`/cart/${bookId}`, { method: 'DELETE' })); }
    catch (requestError) { setError(requestError.message); } finally { setBusyBook(''); }
  }
  if (cart === null && !error) return <main className="cart-page"><div className="section cart-loading">Loading your cart…</div></main>;
  const items = cart?.items || [];
  const shipping = items.length ? 49 : 0;
  const total = (cart?.subtotal || 0) + shipping;

  return <main className="cart-page"><section className="section"><p className="eyebrow">YOUR BOOKSMART BAG</p><div className="cart-heading"><h1>Your cart</h1><Link to="/books">Continue shopping <span>→</span></Link></div>{error && <p className="form-error">{error}</p>}
    {items.length === 0 ? <div className="empty-cart"><div className="empty-cart-icon">⌑</div><h2>Your cart is waiting.</h2><p>There are thousands of affordable books ready for their next chapter.</p><Link to="/books" className="button button-dark">Browse books <span>→</span></Link></div> : <div className="cart-layout"><div className="cart-items">{items.map(({ book, quantity }) => <article className={`cart-item ${busyBook === book._id ? 'is-updating' : ''}`} key={book._id}><img src={book.coverImage || book.images?.[0]} alt={`Cover of ${book.title}`} /><div className="cart-item-info"><span className={`condition-badge ${book.condition.toLowerCase().replace(' ', '-')}`}>{book.condition}</span><h2>{book.title}</h2><p>{book.author}</p><strong>{formatPrice(book.price)}</strong></div><div className="cart-item-actions"><button className="remove-button" onClick={() => removeItem(book._id)} disabled={busyBook === book._id}>Remove</button><div className="quantity-control"><button aria-label="Decrease quantity" disabled={quantity === 1 || busyBook === book._id} onClick={() => updateQuantity(book._id, quantity - 1)}>−</button><span>{quantity}</span><button aria-label="Increase quantity" disabled={busyBook === book._id} onClick={() => updateQuantity(book._id, quantity + 1)}>+</button></div><strong className="cart-line-total">{formatPrice(book.price * quantity)}</strong></div></article>)}</div><aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal ({cart.itemCount} item{cart.itemCount === 1 ? '' : 's'})</span><strong>{formatPrice(cart.subtotal)}</strong></div><div><span>Shipping</span><strong>{formatPrice(shipping)}</strong></div><p className="shipping-note">Free shipping on orders above ₹999</p><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><button className="button button-dark checkout-button" onClick={() => navigate('/checkout')}>Proceed to checkout <span>→</span></button><p className="secure-note">⌑ Secure checkout · Your cart is saved to your account</p></aside></div>}</section></main>;
}
