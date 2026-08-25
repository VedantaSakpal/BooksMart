import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  items: [{ book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true }, title: String, author: String, price: Number, quantity: Number, coverImage: String }],
  fulfillment: { type: String, enum: ['delivery', 'pickup'], required: true },
  address: { fullName: String, phone: String, line1: String, city: String, state: String, postalCode: String },
  paymentMethod: { type: String, enum: ['razorpay', 'stripe', 'pickup'], required: true },
  paymentStatus: { type: String, enum: ['pending', 'pay_on_pickup'], default: 'pending' },
  subtotal: Number, shipping: Number, total: Number,
  status: { type: String, default: 'placed' },
  estimatedDelivery: String
}, { timestamps: true });

export const Order = mongoose.model('Order', orderSchema);
