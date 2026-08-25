import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

const initialForm = { title: '', author: '', isbn: '', category: '', semester: '', condition: 'Good', price: '', description: '' };
const categories = ['Engineering', 'Business', 'Design', 'Medicine', 'Science', 'Arts & Humanities', 'Other'];
const semesters = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'];

export default function SellPage() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fetchingIsbn, setFetchingIsbn] = useState(false);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }
  async function addFiles(fileList) {
    const files = [...fileList].filter((file) => file.type.startsWith('image/')).slice(0, 5 - images.length);
    if (!files.length) return;
    setError(''); setProgress(1);
    const loaded = await Promise.all(files.map((file, index) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onprogress = (event) => { if (event.lengthComputable) setProgress(Math.round(((index + event.loaded / event.total) / files.length) * 100)); };
      reader.onload = () => resolve({ src: reader.result, name: file.name }); reader.onerror = reject; reader.readAsDataURL(file);
    })));
    setImages((current) => [...current, ...loaded]); setProgress(100); setTimeout(() => setProgress(0), 700);
  }
  function drop(event) { event.preventDefault(); setDragging(false); addFiles(event.dataTransfer.files); }
  async function lookupIsbn() {
    const isbn = form.isbn.replace(/[-\s]/g, '');
    if (!isbn) { setError('Enter an ISBN first.'); return; }
    setFetchingIsbn(true); setError('');
    try {
      const response = await fetch(`https://openlibrary.org/isbn/${isbn}.json`);
      if (!response.ok) throw new Error();
      const book = await response.json();
      const author = book.authors?.[0]?.key ? await fetch(`https://openlibrary.org${book.authors[0].key}.json`).then((response) => response.ok ? response.json() : null) : null;
      setForm((current) => ({ ...current, title: book.title || current.title, author: author?.name || current.author }));
    } catch { setError('No book details found for that ISBN. You can enter them manually.'); } finally { setFetchingIsbn(false); }
  }
  async function submit(event) {
    event.preventDefault(); setError(''); setSubmitting(true);
    try {
      await api('/books', { method: 'POST', body: JSON.stringify({ ...form, images: images.map((image) => image.src) }) });
      navigate('/my-listings', { state: { success: 'Your book is live! Students can now discover it.' } });
    } catch (requestError) { setError(requestError.message); } finally { setSubmitting(false); }
  }
  return <main className="sell-page"><div className="section sell-layout"><section className="sell-form-wrap"><p className="eyebrow">SELL ON BOOKSMART</p><h1>Give your book<br /><em>another chapter.</em></h1><p className="sell-lead">Add a few details, upload photos, and connect your book with its next reader.</p><form className="sell-form" onSubmit={submit}>
    <div className="form-section-title"><span>01</span><h2>Book details</h2></div><div className="form-grid"><label className="wide">Title<input name="title" value={form.title} onChange={update} required placeholder="e.g. Introduction to Algorithms" /></label><label className="wide">Author<input name="author" value={form.author} onChange={update} required placeholder="e.g. Thomas H. Cormen" /></label><label>ISBN <div className="isbn-input"><input name="isbn" value={form.isbn} onChange={update} placeholder="978-0-262-03384-8" /><button type="button" onClick={lookupIsbn} disabled={fetchingIsbn}>{fetchingIsbn ? 'Finding…' : 'Auto-fill'}</button></div></label><label>Category<select name="category" value={form.category} onChange={update} required><option value="">Choose a category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label>Semester<select name="semester" value={form.semester} onChange={update}><option value="">Not course specific</option>{semesters.map((semester) => <option key={semester}>{semester}</option>)}</select></label><label>Condition<select name="condition" value={form.condition} onChange={update}>{['New', 'Like New', 'Good', 'Fair'].map((condition) => <option key={condition}>{condition}</option>)}</select></label><label className="price-field">Your price <div><span>₹</span><input type="number" name="price" value={form.price} onChange={update} required min="1" placeholder="0" /></div></label><label className="wide">Description<textarea name="description" value={form.description} onChange={update} maxLength="1000" placeholder="Share highlights, notes, edition, or anything a buyer should know." /><small>{form.description.length}/1000</small></label></div>
    <div className="form-section-title"><span>02</span><h2>Add photos</h2><small>Up to 5 images</small></div><div className={`upload-zone ${dragging ? 'is-dragging' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={drop} onClick={() => inputRef.current?.click()}><input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(event) => addFiles(event.target.files)} /><span className="upload-icon">↑</span><strong>Drop images here or <u>choose files</u></strong><p>JPG, PNG, or WEBP · Max 5 photos</p></div>{progress > 0 && <div className="upload-progress"><span style={{ width: `${progress}%` }} /><small>Preparing images… {progress}%</small></div>}{images.length > 0 && <div className="photo-previews">{images.map((image, index) => <div className="photo-thumb" key={image.src}><img src={image.src} alt="Book upload preview" /><button type="button" onClick={() => setImages((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label="Remove image">×</button>{index === 0 && <span>Cover</span>}</div>)}</div>}
    {error && <p className="form-error" role="alert">{error}</p>}<div className="sell-actions"><button type="button" className="preview-button" onClick={() => setPreview(!preview)}>{preview ? 'Close preview' : 'Preview listing'}</button><button className="button button-dark" disabled={submitting}>{submitting ? 'Listing book…' : 'List book'} <span>→</span></button></div>
  </form></section>{preview && <aside className="listing-preview"><p className="eyebrow">LISTING PREVIEW</p><div className="preview-card">{images[0] ? <img src={images[0].src} alt="Listing cover preview" /> : <div className="preview-cover">Your book<br />cover</div>}<div><span className="condition-badge">{form.condition}</span><h3>{form.title || 'Your book title'}</h3><p>{form.author || 'Author name'}</p><strong>{form.price ? `₹${form.price}` : '₹—'}</strong></div></div><p>This is how your listing will appear to students.</p></aside>}</div></main>;
}
