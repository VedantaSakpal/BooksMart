import { Router } from 'express';
import { checkout, getOrder } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = Router(); router.use(protect); router.post('/checkout', checkout); router.get('/:orderId', getOrder); export default router;
