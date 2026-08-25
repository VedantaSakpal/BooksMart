import { User } from '../models/User.js';

function formatCart(user) {
  const items = user.cart.filter((item) => item.book).map((item) => ({
    id: item._id,
    quantity: item.quantity,
    book: item.book
  }));
  const subtotal = items.reduce((total, item) => total + item.book.price * item.quantity, 0);
  return { items, subtotal, itemCount: items.reduce((total, item) => total + item.quantity, 0) };
}

async function getUserWithCart(userId) {
  return User.findById(userId).populate('cart.book');
}

export async function getCart(req, res, next) {
  try { res.json(formatCart(await getUserWithCart(req.user._id))); }
  catch (error) { next(error); }
}

export async function updateCartItem(req, res, next) {
  try {
    const quantity = Number(req.body.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return res.status(400).json({ message: 'Quantity must be between 1 and 10.' });
    const user = await User.findById(req.user._id);
    const item = user.cart.find((cartItem) => cartItem.book.toString() === req.params.bookId);
    if (!item) return res.status(404).json({ message: 'That book is not in your cart.' });
    item.quantity = quantity;
    await user.save();
    res.json(formatCart(await getUserWithCart(req.user._id)));
  } catch (error) { next(error); }
}

export async function removeCartItem(req, res, next) {
  try {
    const user = await User.findById(req.user._id);
    const before = user.cart.length;
    user.cart = user.cart.filter((cartItem) => cartItem.book.toString() !== req.params.bookId);
    if (user.cart.length === before) return res.status(404).json({ message: 'That book is not in your cart.' });
    await user.save();
    res.json(formatCart(await getUserWithCart(req.user._id)));
  } catch (error) { next(error); }
}
