import express from 'express';
const router = express.Router();

// *============================================|| Route Index ||============================================* //
import menuRoutes from './menu.routes.js';
import orderRoutes from './order.routes.js';

// Mount routes
router.use('/menus', menuRoutes);
router.use('/orders', orderRoutes);

export default router;