import { Book } from '../models/Book.js';

const cover = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;
const starterBooks = [
  { title: 'Introduction to Algorithms', author: 'Cormen, Leiserson & Rivest', price: 680, originalPrice: 1199, category: 'Engineering', course: 'Computer Science', condition: 'Good', coverColor: 'ink', coverImage: cover('photo-1517694712202-14dd9538aa97'), sellerType: 'student' },
  { title: 'The Design of Everyday Things', author: 'Don Norman', price: 420, originalPrice: 699, category: 'Design', course: 'Product Design', condition: 'Like New', coverColor: 'coral', coverImage: cover('photo-1544716278-ca5e3f4abd8c'), sellerType: 'student' },
  { title: 'Principles of Marketing', author: 'Philip Kotler', price: 599, originalPrice: 899, category: 'Business', course: 'BBA', condition: 'New', coverColor: 'gold', coverImage: cover('photo-1517841905240-472988babdf9'), sellerType: 'store' },
  { title: 'Gray’s Anatomy for Students', author: 'Drake, Vogl & Mitchell', price: 820, originalPrice: 1450, category: 'Medicine', course: 'MBBS', condition: 'Good', coverColor: 'teal', coverImage: cover('photo-1532012197267-da84d127e765'), sellerType: 'student' },
  { title: 'Clean Code', author: 'Robert C. Martin', price: 540, originalPrice: 799, category: 'Engineering', course: 'Computer Science', condition: 'Like New', coverColor: 'navy', coverImage: cover('photo-1498050108023-c5249f4df085'), sellerType: 'student' },
  { title: 'The Psychology of Money', author: 'Morgan Housel', price: 249, originalPrice: 399, category: 'Business', course: 'Economics', condition: 'Like New', coverColor: 'sea', coverImage: cover('photo-1554224155-8d04cb21cd6c'), sellerType: 'student' },
  { title: 'Typography Essentials', author: 'Ina Saltz', price: 360, originalPrice: 560, category: 'Design', course: 'Visual Communication', condition: 'Fair', coverColor: 'violet', coverImage: cover('photo-1543002588-bfa74002ed7e'), sellerType: 'student' },
  { title: 'Human Physiology', author: 'Stuart Ira Fox', price: 710, originalPrice: 1099, category: 'Medicine', course: 'B.Pharm', condition: 'New', coverColor: 'clay', coverImage: cover('photo-1505751172876-fa1923c5c528'), sellerType: 'store' }
];

export async function seedBooksIfEmpty() {
  if (await Book.estimatedDocumentCount()) return;
  await Book.insertMany(starterBooks);
  console.log('Created starter book inventory.');
}
