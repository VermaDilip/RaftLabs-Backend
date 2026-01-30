// *============================================|| Message Constants ||============================================* //
export const MENU_MESSAGES = {
  FETCH_SUCCESS: "Menu item(s) fetched successfully",
  FETCH_ERROR: "Error fetching menu item(s)",
  NOT_FOUND: "Menu item not found",
  CREATE_SUCCESS: "Menu item created successfully",
  CREATE_ERROR: "Error creating menu item",
  UPDATE_SUCCESS: "Menu item updated successfully",
  UPDATE_ERROR: "Error updating menu item",
  DELETE_SUCCESS: "Menu item deleted successfully",
  DELETE_ERROR: "Error deleting menu item",
};

// *============================================|| Order Message Constants ||============================================* //
export const ORDER_MESSAGES = {
  FETCH_SUCCESS: "Order(s) fetched successfully",
  FETCH_ERROR: "Error fetching orders",
  NOT_FOUND: "Order not found",
  CREATE_SUCCESS: "Order created successfully",
  CREATE_ERROR: "Error creating order",
  UPDATE_STATUS_SUCCESS: "Order status updated successfully",
  UPDATE_STATUS_ERROR: "Error updating order status",
  INVALID_STATUS: (allowed) => `Invalid status. Allowed: ${allowed.join(", ")}`,
  UPDATE_PAYMENT_SUCCESS: "Payment status updated successfully",
  UPDATE_PAYMENT_ERROR: "Error updating payment status",
  INVALID_PAYMENT_STATUS: (allowed) => `Invalid payment status. Allowed: ${allowed.join(", ")}`,
  CANCEL_SUCCESS: "Order cancelled successfully",
  CANCEL_ERROR: "Error cancelling order",
  SSE_CONNECT: "Connected to order status stream",
};
