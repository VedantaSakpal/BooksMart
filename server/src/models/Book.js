import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, index: 'text' },
  author: { type: String, required: true, trim: true, index: 'text' },
  description: { type: String, trim: true },
  isbn: { type: String, trim: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  category: { type: String, required: true, index: true },
  course: { type: String, trim: true },
  condition: { type: String, enum: ['New', 'Like New', 'Good', 'Fair'], required: true, index: true },
  coverImage: { type: String, default: '' },
  images: [{ type: String }],
  coverColor: { type: String, default: 'teal' },
  sellerType: { type: String, enum: ['store', 'student'], default: 'student' },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  quantity: { type: Number, default: 1, min: 0 }
}, { timestamps: true });

export const Book = mongoose.model('Book', bookSchema);
