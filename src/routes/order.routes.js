import express from 'express';
const router = express.Router();
import orderController from '../controllers/order.controller.js';
import validate from '../middleware/validate.middleware.js';

// *============================================|| Order Routes ||============================================* //
router.get('/', orderController.getAllOrders);          // Get all orders
router.get('/:id', orderController.getOrderById);      // Get order by ID

router.post('/', validate.orderValidation, orderController.createOrder); // Place new order

router.put('/:id/status', orderController.updateOrderStatus);   // Update order status
router.put('/:id/payment', orderController.updatePaymentStatus); // Update payment status
router.put('/:id/cancel', orderController.cancelOrder);          // Cancel order
// SSE stream
router.get("/:orderId/stream", orderController.orderStatusStream);


export default router;
