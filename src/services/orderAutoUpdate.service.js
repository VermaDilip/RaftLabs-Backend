import Order from "../models/order.model.js";
import { ORDER_STATUS_FLOW } from "../utils/orderStatusFlow.js";
import { sendEventToClients } from "../utils/sseClients.js";

// *============================================|| Order Auto Update Service ||============================================* //

const orderIntervals = new Map(); // store intervals per order

export const startAutoOrderStatusUpdate = (orderId) => {
  // Avoid duplicate intervals
  if (orderIntervals.has(orderId)) return;

  const interval = setInterval(async () => {
    try {
      const order = await Order.findById(orderId);
      if (!order) {
        clearInterval(interval);
        orderIntervals.delete(orderId);
        return;
      }

      // Stop if delivered or cancelled
      if (["Delivered", "Cancelled"].includes(order.status)) {
        clearInterval(interval);
        orderIntervals.delete(orderId);
        return;
      }

      const currentIndex = ORDER_STATUS_FLOW.indexOf(order.status);
      const nextStatus = ORDER_STATUS_FLOW[currentIndex + 1];

      if (!nextStatus) return;

      order.status = nextStatus;
      order.updatedAt = Date.now();
      await order.save();

      // 🔥 SEND SSE EVENT
      sendEventToClients(orderId, {
        orderId,
        status: nextStatus,
        updatedAt: order.updatedAt,
      });

      console.log(`✅ Order ${orderId} auto-updated to: ${nextStatus}`);

      // Stop after Delivered
      if (nextStatus === "Delivered") {
        clearInterval(interval);
        orderIntervals.delete(orderId);
      }
    } catch (err) {
      console.error("❌ Auto status update error:", err.message);
    }
  }, 20000); // 🔥 20 seconds

  orderIntervals.set(orderId, interval);
};
