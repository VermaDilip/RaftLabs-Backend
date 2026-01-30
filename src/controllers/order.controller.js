import Order from "../models/order.model.js";
import orderService from "../services/order.service.js";
import { addClient, removeClient } from "../utils/sseClients.js";
import { STATUS_CODES } from "../constants/statusCodes.js";
import { ORDER_MESSAGES } from "../constants/messages.js";

// *=============================================|| Order Controller ||============================================* //

// *=============================================|| Get All Orders ||============================================* //
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("items.menuItem");
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: ORDER_MESSAGES.FETCH_SUCCESS,
      data: orders,
    });
  } catch (error) {
    res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: ORDER_MESSAGES.FETCH_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Get Order By ID ||============================================* //
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("items.menuItem");
    if (!order) {
      return res.status(STATUS_CODES.NOT_FOUND).json({
        success: false,
        message: ORDER_MESSAGES.NOT_FOUND,
      });
    }
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: ORDER_MESSAGES.FETCH_SUCCESS,
      data: order,
    });
  } catch (error) {
    res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: ORDER_MESSAGES.FETCH_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Create Order ||============================================* //
export const createOrder = async (req, res) => {
  try {
    const orderData = req.body;
    if (!orderData.status) orderData.status = "Order Received";

    const newOrder = await orderService.createOrder(orderData);
    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: ORDER_MESSAGES.CREATE_SUCCESS,
      data: newOrder,
    });
  } catch (error) {
    res.status(STATUS_CODES.BAD_REQUEST).json({
      success: false,
      message: ORDER_MESSAGES.CREATE_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Update Order Status ||============================================* //
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Order Received", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(STATUS_CODES.BAD_REQUEST).json({
        success: false,
        message: ORDER_MESSAGES.INVALID_STATUS(allowedStatuses),
      });
    }

    const updatedOrder = await orderService.updateOrderStatus(req.params.id, status);
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: ORDER_MESSAGES.UPDATE_STATUS_SUCCESS,
      data: updatedOrder,
    });
  } catch (error) {
    res.status(STATUS_CODES.BAD_REQUEST).json({
      success: false,
      message: ORDER_MESSAGES.UPDATE_STATUS_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Update Payment Status ||============================================* //
export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const allowedPayments = ["pending", "paid", "failed"];

    if (!allowedPayments.includes(paymentStatus)) {
      return res.status(STATUS_CODES.BAD_REQUEST).json({
        success: false,
        message: ORDER_MESSAGES.INVALID_PAYMENT_STATUS(allowedPayments),
      });
    }

    const updatedOrder = await orderService.updatePaymentStatus(req.params.id, paymentStatus);
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: ORDER_MESSAGES.UPDATE_PAYMENT_SUCCESS,
      data: updatedOrder,
    });
  } catch (error) {
    res.status(STATUS_CODES.BAD_REQUEST).json({
      success: false,
      message: ORDER_MESSAGES.UPDATE_PAYMENT_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| Cancel Order ||============================================* //
export const cancelOrder = async (req, res) => {
  try {
    const cancelledOrder = await orderService.updateOrderStatus(req.params.id, "Cancelled");
    res.status(STATUS_CODES.OK).json({
      success: true,
      message: ORDER_MESSAGES.CANCEL_SUCCESS,
      data: cancelledOrder,
    });
  } catch (error) {
    res.status(STATUS_CODES.BAD_REQUEST).json({
      success: false,
      message: ORDER_MESSAGES.CANCEL_ERROR,
      error: error.message,
    });
  }
};

// *=============================================|| SSE: Order Status Stream ||============================================* //
export const orderStatusStream = (req, res) => {
  const { orderId } = req.params;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  res.flushHeaders();

  addClient(orderId, res);

  // Initial SSE event
  res.write(
    `data: ${JSON.stringify({
      message: ORDER_MESSAGES.SSE_CONNECT,
    })}\n\n`
  );

  req.on("close", () => {
    removeClient(orderId, res);
    res.end();
  });
};

export default {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  updatePaymentStatus,
  cancelOrder,
  orderStatusStream,
};
