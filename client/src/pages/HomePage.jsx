import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import BookCard from '../components/BookCard';
import CategoryCard from '../components/CategoryCard';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';

const categories = [
  { icon: '⌘', title: 'Engineering', count: '1,240 books', tone: 'coral' },
  { icon: '⌁', title: 'Business', count: '842 books', tone: 'yellow' },
  { icon: '✦', title: 'Design', count: '316 books', tone: 'violet' },
  { icon: '⚕', title: 'Medicine', count: '967 books', tone: 'blue' }
];

const featuredBooks = [
  { title: 'The Design of Everyday Things', author: 'Don Norman', price: '₹420', condition: 'Like new', color: 'coral', label: 'USED' },
  { title: 'Introduction to Algorithms', author: 'Cormen, Leiserson & Rivest', price: '₹680', condition: 'Good condition', color: 'ink', label: 'USED' },
  { title: 'Atomic Habits', author: 'James Clear', price: '₹299', condition: 'New arrival', color: 'gold', label: 'NEW' },
  { title: 'The Psychology of Money', author: 'Morgan Housel', price: '₹249', condition: 'Like new', color: 'sea', label: 'USED' }
];

const trendingBooks = [
  { title: 'Deep Work', author: 'Cal Newport', price: '₹320', condition: '14 saves today', color: 'navy', label: 'TRENDING' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', price: '₹375', condition: '11 saves today', color: 'clay', label: 'TRENDING' },
  { title: 'Clean Code', author: 'Robert C. Martin', price: '₹540', condition: '9 saves today', color: 'teal', label: 'TRENDING' }
];

export default function HomePage() {
  const { user } = useAuth();
  const joinLink = user ? '/dashboard' : '/signup';

  return <main className="landing-page">
    <HeroBanner joinLink={joinLink} />

    <section className="section category-section" id="categories">
      <div className="section-heading"><div><p className="eyebrow">FIND YOUR SHELF</p><h2>Explore by subject</h2></div><a href="#featured" className="text-link">View all categories <span>→</span></a></div>
      <div className="category-grid">{categories.map((category) => <CategoryCard key={category.title} {...category} />)}</div>
    </section>

    <section className="section book-section" id="featured">
      <div className="section-heading"><div><p className="eyebrow">FRESH ON CAMPUS</p><h2>Featured books</h2></div><a href="#trending" className="text-link">Browse all books <span>→</span></a></div>
      <div className="book-grid">{featuredBooks.map((book) => <BookCard key={book.title} {...book} />)}</div>
    </section>

    <section className="how-section" id="how-it-works">
      <div className="section how-content"><div className="how-intro"><p className="eyebrow">SIMPLE BY DESIGN</p><h2>Pass a book forward.<br />Make someone’s semester.</h2><p>BooksMart keeps great books in student hands and money in student pockets.</p><Link to={joinLink} className="button button-light">Get started free <span>→</span></Link></div><div className="steps">
        <article><span className="step-number">01</span><div><h3>Discover</h3><p>Search thousands of books by title, course, or subject.</p></div></article>
        <article><span className="step-number">02</span><div><h3>Connect</h3><p>Find the right book at a price that works for you.</p></div></article>
        <article><span className="step-number">03</span><div><h3>Give it another life</h3><p>Sell yours when the semester ends. It’s that easy.</p></div></article>
      </div></div>
    </section>

    <section className="section book-section" id="trending">
      <div className="section-heading"><div><p className="eyebrow">MOST WANTED</p><h2>Trending on campus</h2></div><span className="live-note"><i /> Live this week</span></div>
      <div className="book-grid three-up">{trendingBooks.map((book) => <BookCard key={book.title} {...book} />)}</div>
    </section>

    <section className="social-proof"><div className="section proof-grid"><div className="quote-card"><span className="quote-mark">“</span><blockquote>I found my entire second-semester reading list here for less than the price of one new textbook.</blockquote><div className="quote-person"><span className="avatar">AR</span><div><strong>Ananya R.</strong><small>Computer Science, 2026</small></div></div></div><div className="stats"><p className="eyebrow">A GROWING COMMUNITY</p><div className="stat-grid"><div><strong>12k<span>+</span></strong><p>student readers</p></div><div><strong>18k<span>+</span></strong><p>books recirculated</p></div><div><strong>₹42L<span>+</span></strong><p>saved by students</p></div><div><strong>4.9<span>/5</span></strong><p>community rating</p></div></div></div></div></section>

    <section className="sell-banner"><div className="section sell-content"><div><p className="eyebrow">YOUR OLD BOOKS ARE SOMEONE’S NEXT GREAT FIND</p><h2>Clear your shelf.<br />Fill your wallet.</h2></div><Link to={joinLink} className="button button-accent">Start selling <span>→</span></Link></div></section>
    <Footer />
  </main>;
}
