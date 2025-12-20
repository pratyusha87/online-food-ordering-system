const express = require("express");
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  cancelOrder
} = require("../controllers/orderctrl");
const { protect } = require("../middleware/auth");

const router = express.Router();

// User routes
router.post("/", protect, createOrder);
router.get("/user/my-orders", protect, getUserOrders);
router.get("/:id", protect, getOrderById);
router.patch("/:id/cancel", protect, cancelOrder);

// Admin routes
router.get("/", protect, getAllOrders);
router.patch("/:id/status", protect, updateOrderStatus);

module.exports = router;
