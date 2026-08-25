import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectDatabase, databaseIsConnected } from './config/db.js';
import { requireDatabase } from './middleware/databaseMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import { seedBooksIfEmpty } from './utils/seedBooks.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '12mb' }));

app.get('/api/health', (_req, res) => res.status(databaseIsConnected() ? 200 : 503).json({
  status: databaseIsConnected() ? 'ok' : 'database_unavailable'
}));
app.use('/api/auth', requireDatabase, authRoutes);
app.use('/api/books', requireDatabase, bookRoutes);
app.use('/api/cart', requireDatabase, cartRoutes);
app.use('/api/orders', requireDatabase, orderRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === 'ValidationError') return res.status(400).json({ message: error.message });
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
});

app.listen(port, () => console.log(`API listening on port ${port}`));

connectDatabase()
  .then(seedBooksIfEmpty)
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    console.error('The API is still running, but sign-up and login are unavailable until MongoDB connects.');
  });
