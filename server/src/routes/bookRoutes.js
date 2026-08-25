import { Router } from 'express';
import { addToCart, createBook, getBooks, getMyListings } from '../controllers/bookController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', getBooks);
router.get('/mine', protect, getMyListings);
router.post('/', protect, createBook);
router.post('/:bookId/cart', protect, addToCart);
export default router;
