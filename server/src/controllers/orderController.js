import { User } from '../models/User.js';
import { Order } from '../models/Order.js';

export async function checkout(req, res, next) {
  try {
    const { fulfillment, address = {}, paymentMethod } = req.body;
    if (!['delivery', 'pickup'].includes(fulfillment)) return res.status(400).json({ message: 'Choose delivery or campus pickup.' });
    if (fulfillment === 'pickup' && paymentMethod !== 'pickup') return res.status(400).json({ message: 'Campus pickup uses pay on pickup.' });
    if (fulfillment === 'delivery' && !['razorpay', 'stripe'].includes(paymentMethod)) return res.status(400).json({ message: 'Choose Razorpay or Stripe for delivery.' });
    if (fulfillment === 'delivery' && ['fullName', 'phone', 'line1', 'city', 'state', 'postalCode'].some((key) => !String(address[key] || '').trim())) return res.status(400).json({ message: 'Complete all delivery address fields.' });
    const user = await User.findById(req.user._id).populate('cart.book');
    const items = user.cart.filter((item) => item.book && item.book.quantity > 0);
    if (!items.length) return res.status(400).json({ message: 'Your cart is empty.' });
    const subtotal = items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
    const shipping = fulfillment === 'delivery' && subtotal < 999 ? 49 : 0;
    const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(Date.now() + 5 * 86400000));
    const order = await Order.create({ customer: user._id, items: items.map((item) => ({ book: item.book._id, title: item.book.title, author: item.book.author, price: item.book.price, quantity: item.quantity, coverImage: item.book.coverImage })), fulfillment, address: fulfillment === 'delivery' ? address : {}, paymentMethod, paymentStatus: fulfillment === 'pickup' ? 'pay_on_pickup' : 'pending', subtotal, shipping, total: subtotal + shipping, estimatedDelivery: fulfillment === 'pickup' ? 'Ready for campus pickup within 24 hours' : `Estimated delivery: ${date}` });
    user.cart = []; await user.save(); res.status(201).json({ order });
  } catch (error) { next(error); }
}
export async function getOrder(req, res, next) { try { const order = await Order.findOne({ _id: req.params.orderId, customer: req.user._id }); if (!order) return res.status(404).json({ message: 'Order not found.' }); res.json({ order }); } catch (error) { next(error); } }
