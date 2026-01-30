import Order from '../models/order.model.js';
import Menu from '../models/menu.model.js';
import { startAutoOrderStatusUpdate } from "./orderAutoUpdate.service.js";

// *=============================================|| Order Service ||============================================* //
class OrderService {

  // *============================================|| Validate Order Items ||============================================* //
  async validateOrderItems(items) {
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const menuItem = await Menu.findById(item.menuItem);
      if (!menuItem) {
        throw new Error(`Menu item ${item.menuItem} not found`);
      }
      if (!menuItem.isAvailable) {
        throw new Error(`Menu item ${menuItem.name} is not available`);
      }
      if (item.quantity < 1) {
        throw new Error('Quantity must be at least 1');
      }

      validatedItems.push({
        menuItem: item.menuItem,
        quantity: item.quantity,
        price: menuItem.price,
      });

      totalAmount += menuItem.price * item.quantity;
    }

    return { validatedItems, totalAmount };
  }

  async createOrder(orderData) {
  const { validatedItems, totalAmount } =
    await this.validateOrderItems(orderData.items);

  const newOrder = new Order({
    customerName: orderData.customerName,
    customerEmail: orderData.customerEmail,
    customerPhone: orderData.customerPhone,
    deliveryAddress: orderData.deliveryAddress,
    items: validatedItems,
    totalAmount,
    status: "Order Received",
    paymentStatus: "paid",
  });

  await newOrder.save();

  //START AUTO STATUS UPDATE
  startAutoOrderStatusUpdate(newOrder._id.toString());

  return newOrder;
}


  // Update order status
  async updateOrderStatus(orderId, newStatus) {
    const order = await Order.findById(orderId);
    if (!order) throw new Error('Order not found');

    const validStatuses = [
      'Order Received',
      'Preparing',
      'Out for Delivery',
      'Delivered',
      'Cancelled',
    ];

    if (!validStatuses.includes(newStatus)) throw new Error('Invalid status');

    // Prevent changing Delivered/Cancelled orders
    if (order.status === 'Delivered' && newStatus !== 'Delivered') {
      throw new Error('Cannot change status of delivered order');
    }
    if (order.status === 'Cancelled') {
      throw new Error('Cannot change status of cancelled order');
    }

    order.status = newStatus;
    order.updatedAt = Date.now();

    // Optional: set estimated delivery time for "Order Received"
    if (newStatus === 'Order Received') {
      order.estimatedDeliveryTime = new Date(Date.now() + 45 * 60 * 1000); // 45 minutes from now
    }

    await order.save();
    return order;
  }

  // Update payment status
  async updatePaymentStatus(orderId, paymentStatus) {
    const order = await Order.findById(orderId);
    if (!order) throw new Error('Order not found');

    const validStatuses = ['pending', 'paid', 'failed'];
    if (!validStatuses.includes(paymentStatus)) throw new Error('Invalid payment status');

    order.paymentStatus = paymentStatus;
    order.updatedAt = Date.now();
    await order.save();

    return order;
  }

  // Cancel order
  async cancelOrder(orderId) {
    const order = await Order.findById(orderId);
    if (!order) throw new Error('Order not found');

    if (order.status === 'Delivered') {
      throw new Error('Cannot cancel a delivered order');
    }

    order.status = 'Cancelled';
    order.updatedAt = Date.now();
    await order.save();

    return order;
  }
}

export default new OrderService();
