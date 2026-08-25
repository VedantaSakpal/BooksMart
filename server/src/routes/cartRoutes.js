import { Router } from 'express';
import { getCart, removeCartItem, updateCartItem } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();
router.use(protect);
router.get('/', getCart);
router.patch('/:bookId', updateCartItem);
router.delete('/:bookId', removeCartItem);
export default router;
