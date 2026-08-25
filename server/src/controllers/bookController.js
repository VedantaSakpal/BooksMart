import { Book } from '../models/Book.js';

const allowedSorts = {
  newest: { createdAt: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  title: { title: 1 }
};

export async function getBooks(req, res, next) {
  try {
    const { search = '', category, condition, minPrice, maxPrice, sort = 'newest' } = req.query;
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(24, Math.max(1, Number.parseInt(req.query.limit, 10) || 8));
    const query = { quantity: { $gt: 0 } };

    if (search.trim()) {
      const expression = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      query.$or = [{ title: expression }, { author: expression }, { course: expression }, { category: expression }];
    }
    if (category && category !== 'All') query.category = category;
    if (condition && condition !== 'All') query.condition = condition;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const [books, total] = await Promise.all([
      Book.find(query).sort(allowedSorts[sort] || allowedSorts.newest).skip((page - 1) * limit).limit(limit),
      Book.countDocuments(query)
    ]);
    res.json({ books, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
  } catch (error) { next(error); }
}

export async function addToCart(req, res, next) {
  try {
    const book = await Book.findOne({ _id: req.params.bookId, quantity: { $gt: 0 } });
    if (!book) return res.status(404).json({ message: 'This book is no longer available.' });
    const item = req.user.cart.find((cartItem) => cartItem.book.toString() === book.id);
    if (item) item.quantity += 1;
    else req.user.cart.push({ book: book._id, quantity: 1 });
    await req.user.save();
    res.status(201).json({ message: `${book.title} was added to your cart.`, cartCount: req.user.cart.length });
  } catch (error) { next(error); }
}

export async function createBook(req, res, next) {
  try {
    const { title, author, isbn, category, course, semester, condition, price, description, images = [] } = req.body;
    if (!title || !author || !category || !condition || !price) {
      return res.status(400).json({ message: 'Title, author, category, condition, and price are required.' });
    }
    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({ message: 'Enter a valid price greater than zero.' });
    }
    if (!Array.isArray(images) || images.length > 5 || images.some((image) => typeof image !== 'string' || !image.startsWith('data:image/'))) {
      return res.status(400).json({ message: 'Add up to five valid book images.' });
    }
    const book = await Book.create({
      title, author, isbn, category, course: [course, semester].filter(Boolean).join(' · '), condition,
      price: Number(price), description, images, coverImage: images[0] || '', seller: req.user._id, sellerType: 'student'
    });
    res.status(201).json({ message: 'Your book is listed and ready for students to find.', book });
  } catch (error) { next(error); }
}

export async function getMyListings(req, res, next) {
  try {
    const books = await Book.find({ seller: req.user._id }).sort({ createdAt: -1 });
    res.json({ books });
  } catch (error) { next(error); }
}
